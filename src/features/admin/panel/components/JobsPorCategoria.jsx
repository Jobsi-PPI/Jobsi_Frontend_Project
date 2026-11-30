import { etiquetaCategoria } from "../../jobs/jobsAdminUtils";

const JobsPorCategoria = ({ porCategoria, total }) => {
    const filas = Object.entries(porCategoria).sort(([, a], [, b]) => b - a);
    const maximo = Math.max(...filas.map(([, cantidad]) => cantidad), 0);

    return (
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-baseline justify-between">
                <h2 className="text-xl font-bold text-gray-900">Jobs por categoría</h2>
                <span className="text-sm text-gray-500">{total.toLocaleString("es-CO")} en total</span>
            </div>

            <ul className="mt-5 space-y-3">
                {filas.map(([categoria, cantidad]) => (
                    <li key={categoria} className="grid grid-cols-[8.5rem_minmax(0,1fr)_2.5rem] items-center gap-3">
                        <span className="truncate text-sm font-semibold text-gray-700">{etiquetaCategoria(categoria)}</span>
                        <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                            <div
                                className="h-full rounded-full bg-[#1e3a8a]"
                                style={{ width: `${maximo === 0 ? 0 : (cantidad / maximo) * 100}%` }}
                            />
                        </div>
                        <span className="text-right text-sm font-bold text-gray-900">{cantidad.toLocaleString("es-CO")}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default JobsPorCategoria;
