import Chip from "../../components/Chip";

const TarjetaMetrica = ({ icono, valor, etiqueta, detalle, proximamente = false }) => (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="flex items-start justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6ecfb] text-xl text-[#1e3a8a]">
                {icono}
            </span>
            {proximamente && <Chip>Próximamente</Chip>}
        </div>
        <p className={`mt-4 text-4xl font-bold ${proximamente ? "text-gray-300" : "text-gray-900"}`}>{valor}</p>
        <p className="mt-1 font-semibold text-gray-700">{etiqueta}</p>
        {detalle && <p className="mt-2 text-sm text-gray-500">{detalle}</p>}
    </div>
);

export default TarjetaMetrica;
