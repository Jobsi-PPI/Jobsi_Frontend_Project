import { Link } from "react-router-dom";
import { FiBriefcase, FiChevronRight } from "react-icons/fi";

import Chip from "../../components/Chip";
import { capitalizar } from "../../../../utils/formatUtils";

const ESTADOS = {
    PENDIENTE: { etiqueta: "Pendientes", color: "bg-[#ffb906]" },
    ASIGNADO: { etiqueta: "Asignados", color: "bg-[#1e3a8a]" },
    FINALIZADO: { etiqueta: "Finalizados", color: "bg-green-500" },
    CANCELADO: { etiqueta: "Cancelados", color: "bg-gray-400" },
};

const ORDEN = Object.keys(ESTADOS);

const porcentaje = (cantidad, total) => (total === 0 ? 0 : Math.round((cantidad / total) * 100));

const JobsPorEstado = ({ porEstado, total }) => {
    // El catálogo trae estados que hoy no se usan (p. ej. BLOQUEADO): solo se muestran si tienen Jobs
    const otros = Object.keys(porEstado).filter((clave) => !ORDEN.includes(clave) && porEstado[clave] > 0);
    const claves = [...ORDEN.filter((clave) => clave in porEstado), ...otros];
    const filas = claves.map((clave) => ({
        clave,
        cantidad: porEstado[clave],
        etiqueta: ESTADOS[clave]?.etiqueta ?? capitalizar(clave),
        color: ESTADOS[clave]?.color ?? "bg-gray-300",
    }));

    return (
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-baseline justify-between">
                <h2 className="text-xl font-bold text-gray-900">Jobs por estado</h2>
                <span className="text-sm text-gray-500">{total.toLocaleString("es-CO")} en total</span>
            </div>

            <div className="mt-5 flex h-3 gap-0.5 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
                {filas
                    .filter((fila) => fila.cantidad > 0)
                    .map((fila) => (
                        <div key={fila.clave} className={fila.color} style={{ width: `${(fila.cantidad / total) * 100}%` }} />
                    ))}
            </div>

            <ul className="mt-4 divide-y divide-gray-100">
                {filas.map((fila) => (
                    <li key={fila.clave}>
                        <Link
                            to={`/admin/jobs?estado=${fila.clave}`}
                            className="group flex items-center gap-3 !border-0 !bg-transparent !px-0 !py-3 !text-gray-900 !no-underline"
                        >
                            <span className={`h-3 w-3 rounded-sm ${fila.color}`} />
                            <span className="flex-1 font-semibold">{fila.etiqueta}</span>
                            <span className="font-bold">{fila.cantidad.toLocaleString("es-CO")}</span>
                            <span className="w-12 text-right text-sm text-gray-500">{porcentaje(fila.cantidad, total)}%</span>
                            <FiChevronRight className="h-4 w-4 text-gray-300 transition group-hover:text-gray-600" />
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm text-gray-600">
                <FiBriefcase className="h-4 w-4 text-[#1e3a8a]" />
                <span className="flex-1">Jobs publicados esta semana</span>
                <Chip>Próximamente</Chip>
            </div>
        </section>
    );
};

export default JobsPorEstado;
