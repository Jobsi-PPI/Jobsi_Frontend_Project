import { FiUsers, FiBriefcase, FiInbox, FiStar } from "react-icons/fi";

import AdminPageHeader from "../components/AdminPageHeader";
import ErrorState from "../../../components/ui/states/ErrorState";
import TarjetaMetrica from "./components/TarjetaMetrica";
import JobsPorEstado from "./components/JobsPorEstado";
import AlertaTrabados from "./components/AlertaTrabados";
import AccesosRapidos from "./components/AccesosRapidos";
import PanelSkeleton from "./components/PanelSkeleton";
import { usePanelAdmin } from "./hooks/usePanelAdmin";

const formatear = (numero) => numero.toLocaleString("es-CO");

const PanelAdmin = () => {
    const { metricas, loading, error, reintentar } = usePanelAdmin();

    const promedioPostulaciones =
        metricas && metricas.totalTrabajos > 0
            ? (metricas.totalSolicitudes / metricas.totalTrabajos).toLocaleString("es-CO", { maximumFractionDigits: 1 })
            : null;

    const accesos = metricas && [
        { etiqueta: "Usuarios suspendidos", cantidad: metricas.usuariosBloqueados, enlace: "/admin/usuarios?filtro=suspendidos" },
        { etiqueta: "Administradores", enlace: "/admin/usuarios?filtro=admins" },
        { etiqueta: "Jobs ocultos" },
    ];

    return (
        <>
            <AdminPageHeader titulo="Panel" descripcion="Resumen de la actividad en Jobsi" />

            <div className="mt-8">
                {loading && <PanelSkeleton />}

                {error && (
                    <ErrorState
                        title="No pudimos cargar el panel"
                        description="Revisa tu conexión e intenta de nuevo."
                        onRetry={reintentar}
                    />
                )}

                {metricas && !loading && (
                    <div className="space-y-5">
                        <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
                            <TarjetaMetrica
                                icono={<FiUsers />}
                                valor={formatear(metricas.totalUsuarios)}
                                etiqueta="Usuarios totales"
                                detalle={`${formatear(metricas.usuariosActivos)} activos · ${formatear(metricas.usuariosBloqueados)} suspendidos`}
                            />
                            <TarjetaMetrica
                                icono={<FiBriefcase />}
                                valor="—"
                                etiqueta="Jobs publicados esta semana"
                                detalle={`${formatear(metricas.totalTrabajos)} en total`}
                                proximamente
                            />
                            <TarjetaMetrica
                                icono={<FiInbox />}
                                valor={formatear(metricas.totalSolicitudes)}
                                etiqueta="Postulaciones totales"
                                detalle={promedioPostulaciones && `${promedioPostulaciones} por Job en promedio`}
                            />
                            <TarjetaMetrica icono={<FiStar />} valor="—" etiqueta="Calificación promedio" proximamente />
                        </div>

                        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
                            <JobsPorEstado porEstado={metricas.trabajosPorEstado} total={metricas.totalTrabajos} />
                            <div className="space-y-5">
                                <AlertaTrabados />
                                <AccesosRapidos accesos={accesos} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default PanelAdmin;
