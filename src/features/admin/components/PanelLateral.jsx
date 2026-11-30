import { useEffect } from "react";
import { FiX } from "react-icons/fi";

// isOpen / closing / opening vienen de useModalState
const PanelLateral = ({ isOpen, closing, opening, onClose, titulo, pie, children }) => {
    useEffect(() => {
        if (!isOpen) return;

        const cerrarConEsc = (e) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", cerrarConEsc);
        return () => document.removeEventListener("keydown", cerrarConEsc);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const oculto = closing || opening;

    return (
        <div className="fixed inset-0 z-40">
            <div
                onClick={onClose}
                aria-hidden="true"
                className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${oculto ? "opacity-0" : "opacity-100"}`}
            />

            <aside
                role="dialog"
                aria-modal="true"
                aria-label={titulo}
                className={`absolute right-0 top-0 flex h-full w-full max-w-[480px] flex-col bg-white shadow-2xl transition-transform duration-300 ${
                    oculto ? "translate-x-full" : "translate-x-0"
                }`}
            >
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                    <h2 className="text-xl font-bold text-gray-900">{titulo}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar"
                        className="!flex !h-10 !w-10 !items-center !justify-center !rounded-xl !border-0 !bg-gray-100 !p-0 !text-gray-700 hover:!bg-gray-200"
                    >
                        <FiX className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>

                {pie && <div className="border-t border-gray-100 px-6 py-5">{pie}</div>}
            </aside>
        </div>
    );
};

export default PanelLateral;
