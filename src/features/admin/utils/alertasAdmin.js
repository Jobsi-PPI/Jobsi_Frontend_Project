import Swal from "sweetalert2";

// Swal interpreta el title como HTML y los nombres vienen de usuarios registrados
const escaparHtml = (texto) =>
    String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const ICONO_ALERTA =
    '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';

const TONOS = {
    peligro: { icono: "!bg-red-50 !text-red-600", confirmar: "!bg-red-600 hover:!bg-red-700" },
    primario: { icono: "!bg-blue-50 !text-[#1e3a8a]", confirmar: "!bg-[#1e3a8a] hover:!bg-[#1b347c]" },
};

// Los "!" son necesarios: el CSS de SweetAlert2 no está en @layer y gana sobre las utilidades de Tailwind
export const confirmarAccion = ({ titulo, texto, confirmar, cancelar = "Cancelar", tono = "peligro" }) =>
    Swal.fire({
        title: escaparHtml(titulo),
        text: texto,
        icon: "warning",
        iconHtml: ICONO_ALERTA,
        showCancelButton: true,
        reverseButtons: true,
        focusCancel: true,
        confirmButtonText: confirmar,
        cancelButtonText: cancelar,
        buttonsStyling: false,
        customClass: {
            popup: "!w-[28rem] !max-w-[92vw] !items-start !rounded-3xl !p-8 !text-left",
            icon: `!mx-0 !mb-4 !mt-0 !h-14 !w-14 !border-0 ${TONOS[tono].icono}`,
            title: "!m-0 !justify-start !p-0 !text-left !text-xl !font-extrabold !text-gray-900",
            htmlContainer: "!m-0 !mt-2 !p-0 !text-left !text-base !text-gray-600",
            actions: "!m-0 !mt-6 !grid !w-full !grid-cols-2 !gap-3",
            cancelButton: "!m-0 !rounded-xl !border !border-gray-300 !bg-white !px-4 !py-3 !font-bold !text-gray-900 hover:!bg-gray-50",
            confirmButton: `!m-0 !rounded-xl !px-4 !py-3 !font-bold !text-white ${TONOS[tono].confirmar}`,
        },
    });

export const avisarExito = (titulo) =>
    Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: escaparHtml(titulo),
        showConfirmButton: false,
        timer: 2500,
        timerProgressBar: true,
    });

export const avisarError = (error, titulo = "No se pudo completar la acción") =>
    Swal.fire({
        icon: "error",
        title: titulo,
        text: error?.response?.data?.message ?? "Intenta de nuevo en unos momentos.",
        confirmButtonColor: "#1e3a8a",
    });
