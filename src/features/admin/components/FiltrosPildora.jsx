// Los "!" son necesarios: index.css define estilos globales para <button> fuera de @layer y ganan sobre las utilidades
const FiltrosPildora = ({ opciones, valor, onChange }) => (
    <div className="flex flex-wrap gap-2">
        {opciones.map((opcion) => {
            const activa = opcion.valor === valor;

            return (
                <button
                    key={opcion.valor}
                    type="button"
                    aria-pressed={activa}
                    onClick={() => onChange(opcion.valor)}
                    className={`flex items-center gap-2 !rounded-full !border !px-4 !py-1.5 !text-sm !font-semibold transition ${
                        activa
                            ? "!border-[#1e3a8a] !bg-[#1e3a8a] !text-white"
                            : "!border-gray-300 !bg-white !text-gray-800 hover:!border-[#1e3a8a]"
                    }`}
                >
                    {opcion.etiqueta}
                    <span className={`text-xs ${activa ? "text-blue-200" : "text-gray-500"}`}>{opcion.conteo}</span>
                </button>
            );
        })}
    </div>
);

export default FiltrosPildora;
