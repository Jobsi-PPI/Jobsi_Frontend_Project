import { FiUsers } from "react-icons/fi";

import { useAuth } from "../../../context/AuthContext";
import AdminPageHeader from "../components/AdminPageHeader";
import CampoBusqueda from "../components/CampoBusqueda";
import FiltrosPildora from "../components/FiltrosPildora";
import EmptyState from "../../../components/ui/states/EmptyState";
import ErrorState from "../../../components/ui/states/ErrorState";
import BotonExportarPdf from "../informes/components/BotonExportarPdf";
import { useExportarPdf } from "../informes/hooks/useExportarPdf";
import { generarInformeUsuarios } from "../informes/generadores/informeUsuarios";
import TablaUsuarios from "./components/TablaUsuarios";
import UsuariosSkeleton from "./components/UsuariosSkeleton";
import DetalleUsuario from "./components/DetalleUsuario";
import { useUsuariosAdmin } from "./hooks/useUsuariosAdmin";

const FILTROS = [
    { valor: "todos", etiqueta: "Todos" },
    { valor: "activos", etiqueta: "Activos" },
    { valor: "suspendidos", etiqueta: "Suspendidos" },
    { valor: "admins", etiqueta: "Admins" },
];

const UsuariosAdmin = () => {
    const { user } = useAuth();
    const admin = useUsuariosAdmin();
    const { exportando, exportar } = useExportarPdf();
    const opciones = FILTROS.map((filtro) => ({ ...filtro, conteo: admin.conteos[filtro.valor] }));
    const buscando = admin.busqueda.trim() !== "";

    const filtrosAplicados = [
        admin.filtro !== "todos" && `Estado: ${FILTROS.find((filtro) => filtro.valor === admin.filtro).etiqueta}`,
        buscando && `Búsqueda: "${admin.busqueda.trim()}"`,
    ].filter(Boolean);

    const exportarPdf = () =>
        exportar(() =>
            generarInformeUsuarios({
                usuarios: admin.usuarios,
                filtros: filtrosAplicados,
                admin: user,
                limite: admin.truncado ? { cargados: admin.conteos.todos, total: admin.total } : null,
            }),
        );

    return (
        <>
            <AdminPageHeader
                titulo="Usuarios"
                descripcion="Busca, revisa y gestiona las cuentas de los estudiantes"
                acciones={
                    <BotonExportarPdf
                        exportando={exportando}
                        disabled={admin.loading || admin.error || admin.usuarios.length === 0}
                        onClick={exportarPdf}
                    />
                }
            />

            <div className="mt-8 space-y-5">
                <CampoBusqueda
                    valor={admin.busqueda}
                    onChange={admin.setBusqueda}
                    placeholder="Buscar por nombre, correo o cédula"
                />
                <FiltrosPildora opciones={opciones} valor={admin.filtro} onChange={admin.setFiltro} />

                {admin.loading && <UsuariosSkeleton />}

                {admin.error && (
                    <ErrorState
                        title="No pudimos cargar los usuarios"
                        description="Revisa tu conexión e intenta de nuevo."
                        onRetry={admin.reintentar}
                    />
                )}

                {!admin.loading && !admin.error && (
                    <>
                        <p className="text-sm text-gray-500">
                            {admin.usuarios.length} {admin.usuarios.length === 1 ? "usuario" : "usuarios"}
                            {admin.truncado && ` · mostrando los primeros ${admin.conteos.todos} de ${admin.total}`}
                        </p>

                        {admin.usuarios.length === 0 ? (
                            <EmptyState
                                icon={<FiUsers />}
                                title={buscando ? "Sin resultados" : "No hay usuarios en este filtro"}
                                description={
                                    buscando
                                        ? "Prueba con otro nombre, correo o cédula."
                                        : "Cambia de pestaña para ver otras cuentas."
                                }
                            />
                        ) : (
                            <TablaUsuarios usuarios={admin.usuarios} onSeleccionar={admin.abrirDetalle} />
                        )}
                    </>
                )}
            </div>

            <DetalleUsuario
                panel={admin.panel}
                onClose={admin.cerrarDetalle}
                usuario={admin.usuarioActivo}
                esPropio={admin.esPropio}
                detalle={admin.detalle}
                procesando={admin.procesando}
                onCambiarRol={admin.cambiarRol}
                onAlternarSuspension={admin.alternarSuspension}
                onEliminar={admin.eliminar}
            />
        </>
    );
};

export default UsuariosAdmin;
