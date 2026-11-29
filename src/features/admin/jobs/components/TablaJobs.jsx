import { FiChevronRight } from "react-icons/fi";

import EstadoBadge from "../../../../components/ui/EstadoBadge";
import { formatearFechaCorta, formatearPesos } from "../../../../utils/formatUtils";
import { etiquetaCategoria, etiquetaSede } from "../jobsAdminUtils";

const ENCABEZADOS = ["Job", "Categoría · Sede", "Estado", "Publicado", "Pago"];

const FilaJob = ({ job, nombreDe, onSeleccionar }) => {
    const abrirConTeclado = (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onSeleccionar(job);
    };

    return (
        <tr
            tabIndex={0}
            onClick={() => onSeleccionar(job)}
            onKeyDown={abrirConTeclado}
            className="cursor-pointer transition hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:outline-none"
        >
            <td className="max-w-xs px-6 py-4">
                <p className="truncate font-bold text-gray-900">{job.titulo}</p>
                <p className="truncate text-sm text-gray-500">por {nombreDe(job.solicitanteCorreo)}</p>
            </td>
            <td className="px-6 py-4 text-gray-600">
                {etiquetaCategoria(job.categoria)} · {etiquetaSede(job.ubicacion)}
            </td>
            <td className="px-6 py-4">
                <EstadoBadge estado={job.estado} />
            </td>
            <td className="whitespace-nowrap px-6 py-4 text-gray-600">{formatearFechaCorta(job.fechaPublicacion)}</td>
            <td className="whitespace-nowrap px-6 py-4 font-bold text-[#1e3a8a]">{formatearPesos(job.pago)}</td>
            <td className="w-12 pr-6 text-gray-300">
                <FiChevronRight className="h-5 w-5" />
            </td>
        </tr>
    );
};

const TablaJobs = ({ jobs, nombreDe, onSeleccionar }) => (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500">
                <tr>
                    {ENCABEZADOS.map((titulo) => (
                        <th key={titulo} scope="col" className="px-6 py-4">
                            {titulo}
                        </th>
                    ))}
                    <th scope="col" className="w-12">
                        <span className="sr-only">Ver detalle</span>
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {jobs.map((job) => (
                    <FilaJob key={job.id} job={job} nombreDe={nombreDe} onSeleccionar={onSeleccionar} />
                ))}
            </tbody>
        </table>
    </div>
);

export default TablaJobs;
