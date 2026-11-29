import { FiSearch } from "react-icons/fi";

const CampoBusqueda = ({ valor, onChange, placeholder }) => (
    <label className="relative block">
        <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
            type="search"
            value={valor}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="w-full rounded-2xl border border-gray-300 bg-white py-3.5 pl-12 pr-4 text-gray-900 outline-none placeholder:text-gray-400 focus-visible:border-[#1e3a8a] focus-visible:ring-2 focus-visible:ring-[#1e3a8a]/30"
        />
    </label>
);

export default CampoBusqueda;
