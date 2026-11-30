const TONOS = {
    azul: "bg-[#1e3a8a] text-white",
    gris: "bg-gray-100 text-gray-600",
    verde: "bg-green-100 text-green-700",
    rojo: "bg-red-100 text-red-700",
};

const Chip = ({ tono = "gris", children }) => (
    <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold ${TONOS[tono]}`}>
        {children}
    </span>
);

export default Chip;
