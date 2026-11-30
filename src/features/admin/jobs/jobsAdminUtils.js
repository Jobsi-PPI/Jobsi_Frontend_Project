import { capitalizar } from "../../../utils/formatUtils";

const CATEGORIAS = {
    ASESORIAS: "Asesorías",
    TAREAS: "Tareas",
    MATERIALES: "Materiales",
    ENTRENAMIENTOS: "Entrenamientos",
    OTRO: "Otro",
};

export const etiquetaCategoria = (categoria) => CATEGORIAS[categoria] ?? capitalizar(categoria);

export const etiquetaSede = (sede) => capitalizar(sede);

export const etiquetaTipoPago = (tipoPago) => capitalizar(tipoPago);

export const ESTADO_PENDIENTE = "PENDIENTE";
export const ESTADO_ASIGNADO = "ASIGNADO";
export const ESTADOS_JOB = [ESTADO_PENDIENTE, ESTADO_ASIGNADO, "FINALIZADO", "CANCELADO"];

// Solo un job activo se puede cancelar: el backend responde 409 si ya terminó
export const esCancelable = (job) => job.estado === ESTADO_PENDIENTE || job.estado === ESTADO_ASIGNADO;

const DIA_MS = 24 * 60 * 60 * 1000;

export const OPCIONES_FECHA = [
    { valor: "todas", etiqueta: "Cualquier fecha", dias: null },
    { valor: "7", etiqueta: "Últimos 7 días", dias: 7 },
    { valor: "30", etiqueta: "Últimos 30 días", dias: 30 },
    { valor: "90", etiqueta: "Últimos 90 días", dias: 90 },
];

export const dentroDelRango = (job, valorFecha) => {
    const { dias } = OPCIONES_FECHA.find((opcion) => opcion.valor === valorFecha);
    return dias === null || Date.now() - new Date(job.fechaPublicacion).getTime() <= dias * DIA_MS;
};

export const valoresUnicos = (jobs, campo) => [...new Set(jobs.map((job) => job[campo]))].sort();
