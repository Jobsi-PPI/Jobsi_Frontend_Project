import { FiAlertTriangle } from "react-icons/fi";

import Chip from "../../components/Chip";

const AlertaTrabados = () => (
    <section className="rounded-2xl border border-[#fde7b0] bg-[#fff6e0] p-5">
        <div className="flex gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffb906] text-xl text-[#1e3a8a]">
                <FiAlertTriangle />
            </span>
            <div>
                <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-gray-900">Jobs trabados</h2>
                    <Chip>Próximamente</Chip>
                </div>
                <p className="mt-1 text-sm text-gray-700">
                    Aquí verás los Jobs que llevan muchos días asignados sin finalizar, para revisarlos y cancelarlos.
                </p>
            </div>
        </div>
    </section>
);

export default AlertaTrabados;
