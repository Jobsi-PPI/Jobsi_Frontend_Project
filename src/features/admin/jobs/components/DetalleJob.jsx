import { FiTag, FiMapPin, FiCreditCard } from "react-icons/fi";

import PanelLateral from "../../components/PanelLateral";
import EstadoBadge from "../../../../components/ui/EstadoBadge";
import { formatearFechaCorta, formatearPesos } from "../../../../utils/formatUtils";
import { etiquetaCategoria, etiquetaSede, etiquetaTipoPago, esCancelable } from "../jobsAdminUtils";

const DatoChip = ({ icono, children }) => (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6ecfb] px-3 py-1.5 text-sm font-semibold text-[#1e3a8a]">
        {icono}
        {children}
    </span>
);

const Dato = ({ etiqueta, valor }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-3">
        <dt className="text-gray-500">{etiqueta}</dt>
        <dd className="text-right font-semibold text-gray-900">{valor}</dd>
    </div>
);

// Los "!" son necesarios: index.css define estilos globales para <button> fuera de @layer y ganan sobre las utilidades
const DetalleJob = ({ panel, onClose, job, nombreDe, totalPostulaciones, procesando, onCancelar, onEliminar }) => {
    const pie = job && (
        <div className="flex gap-3">
            {esCancelable(job) && (
                <button
                    type="button"
                    onClick={onCancelar}
                    disabled={procesando}
                    className="!flex-1 !rounded-xl !border !border-red-200 !bg-white !py-3 !font-bold !text-red-600 transition hover:!bg-red-50 disabled:!cursor-not-allowed disabled:!opacity-50"
                >
                    Cancelar Job
                </button>
            )}
            <button
                type="button"
                onClick={onEliminar}
                disabled={procesando}
                className="!flex-1 !rounded-xl !border-0 !bg-red-600 !py-3 !font-bold !text-white transition hover:!bg-red-700 disabled:!cursor-not-allowed disabled:!opacity-50"
            >
                Eliminar
            </button>
        </div>
    );

    return (
        <PanelLateral
            isOpen={panel.isOpen}
            closing={panel.closing}
            opening={panel.opening}
            onClose={onClose}
            titulo="Detalle del Job"
            pie={pie}
        >
            {job && (
                <div className="space-y-5">
                    <div className="space-y-3">
                        <EstadoBadge estado={job.estado} />
                        <h3 className="text-2xl font-bold text-gray-900">{job.titulo}</h3>
                        <p className="text-3xl font-bold text-[#1e3a8a]">{formatearPesos(job.pago)}</p>
                        <p className="text-gray-600">{job.descripcion}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <DatoChip icono={<FiTag className="h-4 w-4" />}>{etiquetaCategoria(job.categoria)}</DatoChip>
                        <DatoChip icono={<FiMapPin className="h-4 w-4" />}>{etiquetaSede(job.ubicacion)}</DatoChip>
                        {job.tipoPago && (
                            <DatoChip icono={<FiCreditCard className="h-4 w-4" />}>{etiquetaTipoPago(job.tipoPago)}</DatoChip>
                        )}
                    </div>

                    <dl>
                        <Dato etiqueta="Publicado por" valor={nombreDe(job.solicitanteCorreo)} />
                        {job.trabajadorCorreo && <Dato etiqueta="Asignado a" valor={nombreDe(job.trabajadorCorreo)} />}
                        <Dato etiqueta="Postulaciones" valor={totalPostulaciones ?? "—"} />
                        <Dato etiqueta="Publicado el" valor={formatearFechaCorta(job.fechaPublicacion)} />
                    </dl>
                </div>
            )}
        </PanelLateral>
    );
};

export default DetalleJob;
