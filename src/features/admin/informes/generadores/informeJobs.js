import { crearInforme } from "../pdf/plantillaPdf";
import { COLORES } from "../pdf/pdfTema";
import { capitalizar, formatearFechaCorta, formatearPesos } from "../../../../utils/formatUtils";
import { etiquetaCategoria, etiquetaSede } from "../../jobs/jobsAdminUtils";

const numero = (valor) => valor.toLocaleString("es-CO");

const COLOR_ESTADO = {
    Pendiente: [180, 120, 0],
    Asignado: COLORES.azul,
    Finalizado: [21, 128, 61],
    Cancelado: COLORES.suave,
};

const contar = (jobs, estado) => jobs.filter((job) => job.estado === estado).length;

export const generarInformeJobs = async ({ jobs, nombreDe, filtros, admin }) => {
    const informe = await crearInforme({
        titulo: "Informe de Jobs",
        descripcion: `Listado de Jobs (${numero(jobs.length)} ${jobs.length === 1 ? "registro" : "registros"})`,
        admin,
        filtros,
        orientacion: "landscape",
    });

    informe.agregarTarjetas([
        { valor: numero(jobs.length), etiqueta: "Jobs listados" },
        { valor: numero(contar(jobs, "PENDIENTE")), etiqueta: "Pendientes" },
        { valor: numero(contar(jobs, "ASIGNADO")), etiqueta: "Asignados" },
        { valor: numero(contar(jobs, "FINALIZADO")), etiqueta: "Finalizados" },
        { valor: numero(contar(jobs, "CANCELADO")), etiqueta: "Cancelados" },
    ]);

    informe.agregarTabla({
        columnas: [
            { encabezado: "Job" },
            { encabezado: "Solicitante" },
            { encabezado: "Categoría", ancho: 30 },
            { encabezado: "Sede", ancho: 26 },
            { encabezado: "Estado", ancho: 24, color: (valor) => COLOR_ESTADO[valor] },
            { encabezado: "Publicado", ancho: 28 },
            { encabezado: "Pago", ancho: 26, alineacion: "right" },
        ],
        filas: jobs.map((job) => [
            job.titulo,
            nombreDe(job.solicitanteCorreo),
            etiquetaCategoria(job.categoria),
            etiquetaSede(job.ubicacion),
            capitalizar(job.estado),
            formatearFechaCorta(job.fechaPublicacion),
            formatearPesos(job.pago),
        ]),
    });

    informe.guardar("jobsi-informe-jobs");
};
