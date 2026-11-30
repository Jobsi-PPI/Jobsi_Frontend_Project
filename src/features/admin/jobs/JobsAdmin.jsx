import { FiBriefcase } from "react-icons/fi";

import { useAuth } from "../../../context/AuthContext";
import AdminPageHeader from "../components/AdminPageHeader";
import CampoBusqueda from "../components/CampoBusqueda";
import SelectFiltro from "../components/SelectFiltro";
import FiltrosPildora from "../components/FiltrosPildora";
import EmptyState from "../../../components/ui/states/EmptyState";
import ErrorState from "../../../components/ui/states/ErrorState";
import BotonExportarPdf from "../informes/components/BotonExportarPdf";
import { useExportarPdf } from "../informes/hooks/useExportarPdf";
import { generarInformeJobs } from "../informes/generadores/informeJobs";
import TablaJobs from "./components/TablaJobs";
import JobsSkeleton from "./components/JobsSkeleton";
import DetalleJob from "./components/DetalleJob";
import { useJobsAdmin } from "./hooks/useJobsAdmin";
import { OPCIONES_FECHA, etiquetaCategoria, etiquetaSede } from "./jobsAdminUtils";

const TODOS = "TODOS";

const ESTADOS = [
    { valor: TODOS, etiqueta: "Todos" },
    { valor: "PENDIENTE", etiqueta: "Pendientes" },
    { valor: "ASIGNADO", etiqueta: "Asignados" },
    { valor: "FINALIZADO", etiqueta: "Finalizados" },
    { valor: "CANCELADO", etiqueta: "Cancelados" },
];

const JobsAdmin = () => {
    const { user } = useAuth();
    const admin = useJobsAdmin();
    const { exportando, exportar } = useExportarPdf();

    const opcionesEstado = ESTADOS.map((estado) => ({ ...estado, conteo: admin.conteos[estado.valor] ?? 0 }));
    const opcionesCategoria = [
        { valor: TODOS, etiqueta: "Todas las categorías" },
        ...admin.categorias.map((categoria) => ({ valor: categoria, etiqueta: etiquetaCategoria(categoria) })),
    ];
    const opcionesSede = [
        { valor: TODOS, etiqueta: "Todas las sedes" },
        ...admin.sedes.map((sede) => ({ valor: sede, etiqueta: etiquetaSede(sede) })),
    ];
    const opcionesFecha = OPCIONES_FECHA.map(({ valor, etiqueta }) => ({ valor, etiqueta }));

    const hayFiltros =
        admin.busqueda.trim() !== "" || admin.estado !== TODOS || admin.categoria !== TODOS || admin.sede !== TODOS || admin.fecha !== "todas";

    const filtrosAplicados = [
        admin.busqueda.trim() !== "" && `Búsqueda: "${admin.busqueda.trim()}"`,
        admin.estado !== TODOS && `Estado: ${ESTADOS.find((estado) => estado.valor === admin.estado).etiqueta}`,
        admin.categoria !== TODOS && `Categoría: ${etiquetaCategoria(admin.categoria)}`,
        admin.sede !== TODOS && `Sede: ${etiquetaSede(admin.sede)}`,
        admin.fecha !== "todas" && `Fecha: ${opcionesFecha.find((opcion) => opcion.valor === admin.fecha).etiqueta}`,
    ].filter(Boolean);

    const exportarPdf = () =>
        exportar(() =>
            generarInformeJobs({ jobs: admin.jobs, nombreDe: admin.nombreDe, filtros: filtrosAplicados, admin: user }),
        );

    return (
        <>
            <AdminPageHeader
                titulo="Moderación de Jobs"
                descripcion="Revisa, cancela o elimina Jobs publicados"
                acciones={
                    <BotonExportarPdf
                        exportando={exportando}
                        disabled={admin.loading || admin.error || admin.jobs.length === 0}
                        onClick={exportarPdf}
                    />
                }
            />

            <div className="mt-8 space-y-5">
                <div className="flex gap-3">
                    <div className="min-w-0 flex-1">
                        <CampoBusqueda
                            valor={admin.busqueda}
                            onChange={admin.setBusqueda}
                            placeholder="Buscar Job o estudiante"
                        />
                    </div>
                    <div className="w-52 shrink-0">
                        <SelectFiltro
                            etiqueta="Categoría"
                            valor={admin.categoria}
                            onChange={admin.setCategoria}
                            opciones={opcionesCategoria}
                        />
                    </div>
                    <div className="w-44 shrink-0">
                        <SelectFiltro etiqueta="Sede" valor={admin.sede} onChange={admin.setSede} opciones={opcionesSede} />
                    </div>
                    <div className="w-48 shrink-0">
                        <SelectFiltro etiqueta="Fecha" valor={admin.fecha} onChange={admin.setFecha} opciones={opcionesFecha} />
                    </div>
                </div>

                <FiltrosPildora opciones={opcionesEstado} valor={admin.estado} onChange={admin.setEstado} />

                {admin.loading && <JobsSkeleton />}

                {admin.error && (
                    <ErrorState
                        title="No pudimos cargar los Jobs"
                        description="Revisa tu conexión e intenta de nuevo."
                        onRetry={admin.reintentar}
                    />
                )}

                {!admin.loading && !admin.error && (
                    <>
                        <p className="text-sm text-gray-500">
                            {admin.jobs.length} {admin.jobs.length === 1 ? "Job" : "Jobs"}
                        </p>

                        {admin.jobs.length === 0 ? (
                            <EmptyState
                                icon={<FiBriefcase />}
                                title={hayFiltros ? "Sin resultados" : "Aún no hay Jobs publicados"}
                                description={
                                    hayFiltros ? "Prueba con otros filtros o con otra búsqueda." : "Cuando se publiquen, aparecerán aquí."
                                }
                            />
                        ) : (
                            <TablaJobs jobs={admin.jobs} nombreDe={admin.nombreDe} onSeleccionar={admin.abrirDetalle} />
                        )}
                    </>
                )}
            </div>

            <DetalleJob
                panel={admin.panel}
                onClose={admin.cerrarDetalle}
                job={admin.jobActivo}
                nombreDe={admin.nombreDe}
                totalPostulaciones={admin.totalPostulaciones}
                procesando={admin.procesando}
                onCancelar={admin.cancelar}
                onEliminar={admin.eliminar}
            />
        </>
    );
};

export default JobsAdmin;
