import { FiDownload, FiLoader } from "react-icons/fi";

// Los "!" son necesarios: index.css define estilos globales para <button> fuera de @layer y ganan sobre las utilidades
const BotonExportarPdf = ({ onClick, exportando, disabled }) => (
    <button
        type="button"
        onClick={onClick}
        disabled={exportando || disabled}
        aria-busy={exportando}
        className="inline-flex shrink-0 items-center gap-2 !rounded-xl !border-0 !bg-[#1e3a8a] !px-5 !py-2.5 !font-bold !text-white transition hover:!bg-[#1b347c] disabled:!cursor-not-allowed disabled:!opacity-50"
    >
        {exportando ? <FiLoader className="h-4 w-4 animate-spin" /> : <FiDownload className="h-4 w-4" />}
        {exportando ? "Generando…" : "Exportar PDF"}
    </button>
);

export default BotonExportarPdf;
