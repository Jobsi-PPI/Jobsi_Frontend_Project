import { crearInforme } from "../pdf/plantillaPdf";
import { COLORES } from "../pdf/pdfTema";
import { capitalizar } from "../../../../utils/formatUtils";
import { etiquetaCategoria } from "../../jobs/jobsAdminUtils";

const ESTADOS_JOB = {
    PENDIENTE: { etiqueta: "Pendientes", color: COLORES.amarillo },
    ASIGNADO: { etiqueta: "Asignados", color: COLORES.azul },
    FINALIZADO: { etiqueta: "Finalizados", color: COLORES.verde },
    CANCELADO: { etiqueta: "Cancelados", color: COLORES.gris },
};

const numero = (valor) => valor.toLocaleString("es-CO");
const porcentaje = (cantidad, total) => (total === 0 ? 0 : Math.round((cantidad / total) * 100));

export const generarInformeResumen = async ({ metricas, admin }) => {
    const { totalUsuarios, usuariosActivos, usuariosBloqueados, totalTrabajos, totalSolicitudes } = metricas;

    const informe = await crearInforme({
        titulo: "Resumen de actividad",
        descripcion: "Estado general de usuarios, Jobs y postulaciones en Jobsi",
        admin,
    });

    const promedio =
        totalTrabajos > 0 ? (totalSolicitudes / totalTrabajos).toLocaleString("es-CO", { maximumFractionDigits: 1 }) : "—";

    informe.agregarSeccion("Usuarios y actividad");
    informe.agregarTarjetas([
        { valor: numero(totalUsuarios), etiqueta: "Usuarios totales" },
        { valor: numero(usuariosActivos), etiqueta: "Usuarios activos" },
        { valor: numero(usuariosBloqueados), etiqueta: "Usuarios suspendidos" },
    ]);
    informe.agregarTarjetas([
        { valor: numero(totalTrabajos), etiqueta: "Jobs publicados" },
        { valor: numero(totalSolicitudes), etiqueta: "Postulaciones totales" },
        { valor: promedio, etiqueta: "Postulaciones por Job" },
    ]);

    // El catálogo trae estados que hoy no se usan (p. ej. BLOQUEADO): solo se muestran si tienen Jobs
    const estados = Object.entries(metricas.trabajosPorEstado).filter(([clave, cantidad]) => clave in ESTADOS_JOB || cantidad > 0);
    informe.agregarSeccion("Jobs por estado");
    informe.agregarBarras(
        estados.map(([clave, cantidad]) => ({
            etiqueta: ESTADOS_JOB[clave]?.etiqueta ?? capitalizar(clave),
            valor: cantidad,
            color: ESTADOS_JOB[clave]?.color ?? COLORES.gris,
            detalle: `${numero(cantidad)} · ${porcentaje(cantidad, totalTrabajos)}%`,
        })),
    );

    informe.agregarSeccion("Jobs por categoría");
    informe.agregarBarras(
        Object.entries(metricas.trabajosPorCategoria)
            .sort(([, a], [, b]) => b - a)
            .map(([categoria, cantidad]) => ({
                etiqueta: etiquetaCategoria(categoria),
                valor: cantidad,
                color: COLORES.azul,
                detalle: `${numero(cantidad)} · ${porcentaje(cantidad, totalTrabajos)}%`,
            })),
    );

    informe.agregarSeccion("Postulaciones por estado", Object.keys(metricas.solicitudesPorEstado).length);
    informe.agregarTabla({
        columnas: [
            { encabezado: "Estado" },
            { encabezado: "Cantidad", alineacion: "right", ancho: 40 },
            { encabezado: "Porcentaje", alineacion: "right", ancho: 40 },
        ],
        filas: Object.entries(metricas.solicitudesPorEstado).map(([estado, cantidad]) => [
            capitalizar(estado),
            numero(cantidad),
            `${porcentaje(cantidad, totalSolicitudes)}%`,
        ]),
    });

    informe.guardar("jobsi-informe-resumen");
};
