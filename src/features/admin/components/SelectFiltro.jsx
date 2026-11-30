import { FiChevronDown } from "react-icons/fi";

const SelectFiltro = ({ valor, onChange, opciones, etiqueta }) => (
    <label className="relative block">
        <select
            aria-label={etiqueta}
            value={valor}
            onChange={(e) => onChange(e.target.value)}
            className="w-full appearance-none rounded-2xl border border-gray-300 bg-white py-3.5 pl-4 pr-10 font-semibold text-gray-900 outline-none focus-visible:border-[#1e3a8a] focus-visible:ring-2 focus-visible:ring-[#1e3a8a]/30"
        >
            {opciones.map((opcion) => (
                <option key={opcion.valor} value={opcion.valor}>
                    {opcion.etiqueta}
                </option>
            ))}
        </select>
        <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
    </label>
);

export default SelectFiltro;
