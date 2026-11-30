import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useAuth } from "../../../../context/AuthContext";
import { useModalState } from "../../../../components/ui/modals/hooks/useModalState";
import { listarJobsAdmin, cancelarJob, eliminarJob } from "../../../../services/adminServices/jobsService";
import { listarUsuarios } from "../../../../services/adminServices/usersService";
import { listarPostulacionesAdmin } from "../../../../services/adminServices/requestsService";
import { confirmarAccion, avisarExito, avisarError } from "../../utils/alertasAdmin";
import { nombreVisible, normalizarTexto } from "../../usuarios/usuariosAdminUtils";
import { ESTADOS_JOB, dentroDelRango, valoresUnicos } from "../jobsAdminUtils";

const LIMITE_USUARIOS = 500;
const DURACION_CIERRE_PANEL_MS = 300;

const TODOS = "TODOS";

// El backend aún no filtra por sede ni fecha, ni entrega el nombre del solicitante: se resuelve aquí
export const useJobsAdmin = () => {
    const { token } = useAuth();
    const panel = useModalState();

    const [jobs, setJobs] = useState([]);
    const [nombres, setNombres] = useState(new Map());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [busqueda, setBusqueda] = useState("");
    // El Panel enlaza aquí con ?estado=PENDIENTE, etc.
    const [params] = useSearchParams();
    const [estado, setEstado] = useState(() => (ESTADOS_JOB.includes(params.get("estado")) ? params.get("estado") : TODOS));
    const [categoria, setCategoria] = useState(TODOS);
    const [sede, setSede] = useState(TODOS);
    const [fecha, setFecha] = useState("todas");
    const [idActivo, setIdActivo] = useState(null);
    const [postulaciones, setPostulaciones] = useState(null);
    const [procesando, setProcesando] = useState(false);

    const cargar = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            const [listaJobs, pagina] = await Promise.all([
                listarJobsAdmin(token),
                // Sin los nombres la tabla sigue funcionando mostrando el correo
                listarUsuarios({ size: LIMITE_USUARIOS }, token).catch(() => ({ contenido: [] })),
            ]);
            setJobs(listaJobs);
            setNombres(new Map(pagina.contenido.map((usuario) => [usuario.email.toLowerCase(), nombreVisible(usuario)])));
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        cargar();
    }, [cargar]);

    const nombreDe = useCallback((correo) => nombres.get(correo?.toLowerCase()) ?? correo, [nombres]);

    const jobsOrdenados = useMemo(
        () => [...jobs].sort((a, b) => new Date(b.fechaPublicacion) - new Date(a.fechaPublicacion)),
        [jobs],
    );

    const conteos = useMemo(() => {
        const porEstado = { [TODOS]: jobs.length };
        jobs.forEach((job) => {
            porEstado[job.estado] = (porEstado[job.estado] ?? 0) + 1;
        });
        return porEstado;
    }, [jobs]);

    const jobsFiltrados = useMemo(() => {
        const texto = normalizarTexto(busqueda.trim());

        return jobsOrdenados.filter(
            (job) =>
                (estado === TODOS || job.estado === estado) &&
                (categoria === TODOS || job.categoria === categoria) &&
                (sede === TODOS || job.ubicacion === sede) &&
                dentroDelRango(job, fecha) &&
                (!texto || normalizarTexto(`${job.titulo} ${nombreDe(job.solicitanteCorreo)} ${job.solicitanteCorreo}`).includes(texto)),
        );
    }, [jobsOrdenados, estado, categoria, sede, fecha, busqueda, nombreDe]);

    const jobActivo = jobs.find((job) => job.id === idActivo) ?? null;
    const totalPostulaciones = postulaciones?.filter((p) => p.trabajoId === idActivo).length ?? null;

    const abrirDetalle = async (job) => {
        setIdActivo(job.id);
        panel.openModal();

        try {
            setPostulaciones(await listarPostulacionesAdmin(token));
        } catch {
            setPostulaciones(null);
        }
    };

    const ejecutar = async (accion, mensajeExito) => {
        setProcesando(true);
        try {
            await accion();
            avisarExito(mensajeExito);
            return true;
        } catch (err) {
            avisarError(err);
            return false;
        } finally {
            setProcesando(false);
        }
    };

    const cancelar = async () => {
        if (!jobActivo || procesando) return;

        const { isConfirmed } = await confirmarAccion({
            titulo: "¿Cancelar este Job?",
            texto: `"${jobActivo.titulo}" quedará cancelado y sus postulaciones pendientes se cerrarán.`,
            confirmar: "Cancelar Job",
            cancelar: "Volver",
        });
        if (!isConfirmed) return;

        await ejecutar(async () => {
            const actualizado = await cancelarJob(jobActivo.id, token);
            setJobs((previos) => previos.map((job) => (job.id === actualizado.id ? { ...job, ...actualizado } : job)));
        }, "Job cancelado");
    };

    const eliminar = async () => {
        if (!jobActivo || procesando) return;

        const { isConfirmed } = await confirmarAccion({
            titulo: "¿Eliminar este Job?",
            texto: `"${jobActivo.titulo}" se eliminará de forma permanente junto con sus postulaciones.`,
            confirmar: "Eliminar",
        });
        if (!isConfirmed) return;

        const id = jobActivo.id;
        const eliminado = await ejecutar(() => eliminarJob(id, token), "Job eliminado");
        if (!eliminado) return;

        // Se espera al cierre del panel para que no se vacíe mientras se desliza hacia afuera
        panel.closeModal();
        setTimeout(() => setJobs((previos) => previos.filter((job) => job.id !== id)), DURACION_CIERRE_PANEL_MS);
    };

    return {
        loading,
        error,
        reintentar: cargar,
        jobs: jobsFiltrados,
        conteos,
        categorias: valoresUnicos(jobs, "categoria"),
        sedes: valoresUnicos(jobs, "ubicacion"),
        busqueda,
        setBusqueda,
        estado,
        setEstado,
        categoria,
        setCategoria,
        sede,
        setSede,
        fecha,
        setFecha,
        nombreDe,
        panel,
        jobActivo,
        totalPostulaciones,
        procesando,
        abrirDetalle,
        cerrarDetalle: panel.closeModal,
        cancelar,
        eliminar,
    };
};
