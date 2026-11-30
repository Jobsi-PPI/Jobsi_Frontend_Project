import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

import Chip from "../../components/Chip";

const Contenido = ({ etiqueta, cantidad, enlace }) => (
    <>
        <span className="flex-1 font-semibold">{etiqueta}</span>
        {cantidad === undefined ? (
            <Chip>Próximamente</Chip>
        ) : (
            <span className="rounded-full bg-[#eef0f5] px-3 py-1 text-sm font-bold text-gray-700">{cantidad.toLocaleString("es-CO")}</span>
        )}
        {enlace && <FiChevronRight className="h-4 w-4 text-gray-300 transition group-hover:text-gray-600" />}
    </>
);

const AccesosRapidos = ({ accesos }) => (
    <section className="rounded-2xl border border-gray-200 bg-white p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">Accesos rápidos</h2>
        <ul className="mt-2 divide-y divide-gray-100">
            {accesos.map((acceso) => (
                <li key={acceso.etiqueta}>
                    {acceso.enlace ? (
                        <Link
                            to={acceso.enlace}
                            className="group flex items-center gap-3 !border-0 !bg-transparent !px-0 !py-3.5 !text-gray-900 !no-underline"
                        >
                            <Contenido {...acceso} />
                        </Link>
                    ) : (
                        <div className="flex items-center gap-3 py-3.5 text-gray-900">
                            <Contenido {...acceso} />
                        </div>
                    )}
                </li>
            ))}
        </ul>
    </section>
);

export default AccesosRapidos;
