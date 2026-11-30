import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useAuth } from "../../../../context/AuthContext";
import { useModalState } from "../../../../components/ui/modals/hooks/useModalState";
import {
    listarUsuarios,
    bloquearUsuario,
    desbloquearUsuario,
    cambiarRolUsuario,
    eliminarUsuario,
} from "../../../../services/adminServices/usersService";
import { listarJobsAdmin } from "../../../../services/adminServices/jobsService";
import { confirmarAccion, avisarExito, avisarError } from "../../utils/alertasAdmin";
import { ROL_ADMIN, nombreVisible, normalizarTexto } from "../usuariosAdminUtils";

// El backend aún no filtra por nombre ni entrega conteos por tab: se carga todo y se filtra aquí
const LIMITE_USUARIOS = 500;
const JOBS_RECIENTES = 3;

const FILTROS = {
    todos: () => true,
    activos: (usuario) => !usuario.bloqueado,
    suspendidos: (usuario) => usuario.bloqueado,
    admins: (usuario) => usuario.rol === ROL_ADMIN,
};

const mismoCorreo = (a, b) => a?.toLowerCase() === b?.toLowerCase();

export const useUsuariosAdmin = () => {
    const { user, token } = useAuth();
    const panel = useModalState();

    const [usuarios, setUsuarios] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [busqueda, setBusqueda] = useState("");
    // El Panel enlaza aquí con ?filtro=suspendidos o ?filtro=admins
    const [params] = useSearchParams();
    const [filtro, setFiltro] = useState(() => (Object.hasOwn(FILTROS, params.get("filtro")) ? params.get("filtro") : "todos"));
    const [documentoActivo, setDocumentoActivo] = useState(null);
    const [trabajos, setTrabajos] = useState(null);
    const [procesando, setProcesando] = useState(false);

    const cargar = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            const pagina = await listarUsuarios({ size: LIMITE_USUARIOS }, token);
            setUsuarios(pagina.contenido);
            setTotal(pagina.totalElementos);
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        cargar();
    }, [cargar]);

    const conteos = useMemo(
        () => Object.fromEntries(Object.entries(FILTROS).map(([clave, coincide]) => [clave, usuarios.filter(coincide).length])),
        [usuarios],
    );

    const usuariosFiltrados = useMemo(() => {
        const texto = normalizarTexto(busqueda.trim());

        return usuarios.filter(FILTROS[filtro]).filter(
            (usuario) =>
                !texto || normalizarTexto(`${nombreVisible(usuario)} ${usuario.email} ${usuario.documento}`).includes(texto),
        );
    }, [usuarios, filtro, busqueda]);

    const usuarioActivo = usuarios.find((usuario) => usuario.documento === documentoActivo) ?? null;
    const esPropio = mismoCorreo(usuarioActivo?.email, user?.email);

    const detalle = useMemo(() => {
        if (!usuarioActivo || !trabajos) return null;

        const publicados = trabajos.filter((job) => mismoCorreo(job.solicitanteCorreo, usuarioActivo.email));
        const tomados = trabajos.filter((job) => mismoCorreo(job.trabajadorCorreo, usuarioActivo.email));
        const recientes = [...publicados]
            .sort((a, b) => new Date(b.fechaPublicacion) - new Date(a.fechaPublicacion))
            .slice(0, JOBS_RECIENTES);

        return { publicados: publicados.length, tomados: tomados.length, recientes };
    }, [usuarioActivo, trabajos]);

    const abrirDetalle = async (usuario) => {
        setDocumentoActivo(usuario.documento);
        panel.openModal();

        try {
            setTrabajos(await listarJobsAdmin(token));
        } catch {
            setTrabajos(null);
        }
    };

    const ejecutar = async (accion, mensajeExito) => {
        setProcesando(true);
        try {
            const actualizado = await accion();
            setUsuarios((previos) =>
                previos.map((usuario) => (usuario.documento === actualizado.documento ? { ...usuario, ...actualizado } : usuario)),
            );
            avisarExito(mensajeExito);
        } catch (err) {
            avisarError(err);
        } finally {
            setProcesando(false);
        }
    };

    const alternarSuspension = async () => {
        if (!usuarioActivo || esPropio || procesando) return;

        if (usuarioActivo.bloqueado) {
            await ejecutar(() => desbloquearUsuario(usuarioActivo.documento, token), "Cuenta reactivada");
            return;
        }

        const { isConfirmed } = await confirmarAccion({
            titulo: `¿Suspender a ${usuarioActivo.nombre}?`,
            texto: "No podrá iniciar sesión. Sus Jobs y calificaciones se conservan y puedes reactivar la cuenta cuando quieras.",
            confirmar: "Suspender",
        });
        if (!isConfirmed) return;

        await ejecutar(() => bloquearUsuario(usuarioActivo.documento, token), "Cuenta suspendida");
    };

    const cambiarRol = async (rolNuevo) => {
        if (!usuarioActivo || esPropio || procesando || usuarioActivo.rol === rolNuevo) return;

        const ascender = rolNuevo === ROL_ADMIN;
        const { isConfirmed } = await confirmarAccion({
            titulo: ascender
                ? `¿Hacer administrador a ${usuarioActivo.nombre}?`
                : `¿Quitar el rol de administrador a ${usuarioActivo.nombre}?`,
            texto: ascender
                ? "Tendrá acceso completo al panel de administración y podrá gestionar usuarios y Jobs."
                : "Dejará de tener acceso al panel de administración.",
            confirmar: ascender ? "Hacer administrador" : "Quitar rol",
            tono: ascender ? "primario" : "peligro",
        });
        if (!isConfirmed) return;

        await ejecutar(
            () => cambiarRolUsuario(usuarioActivo.documento, rolNuevo, token),
            ascender ? "Ahora es administrador" : "Rol de administrador retirado",
        );
    };

    const eliminar = async () => {
        if (!usuarioActivo || esPropio || procesando) return;

        const { documento, nombre } = usuarioActivo;
        const { isConfirmed } = await confirmarAccion({
            titulo: `¿Eliminar a ${nombre}?`,
            texto: "Se borrará su cuenta de forma permanente y no se puede deshacer. Solo es posible si no tiene Jobs ni postulaciones; de lo contrario, suspéndela.",
            confirmar: "Eliminar",
        });
        if (!isConfirmed) return;

        setProcesando(true);
        try {
            await eliminarUsuario(documento, token);
            panel.closeModal();
            avisarExito("Usuario eliminado");
            // Se espera el cierre del panel para que no quede vacío mientras se anima
            setTimeout(() => {
                setUsuarios((previos) => previos.filter((usuario) => usuario.documento !== documento));
                setTotal((previo) => Math.max(previo - 1, 0));
            }, 300);
        } catch (err) {
            avisarError(err);
        } finally {
            setProcesando(false);
        }
    };

    return {
        loading,
        error,
        reintentar: cargar,
        usuarios: usuariosFiltrados,
        truncado: total > usuarios.length,
        total,
        conteos,
        busqueda,
        setBusqueda,
        filtro,
        setFiltro,
        panel,
        usuarioActivo,
        esPropio,
        detalle,
        procesando,
        abrirDetalle,
        cerrarDetalle: panel.closeModal,
        alternarSuspension,
        cambiarRol,
        eliminar,
    };
};
