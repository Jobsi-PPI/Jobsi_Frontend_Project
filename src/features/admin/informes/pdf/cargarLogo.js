import logo from "../../../../assets/Jobsi_home_logo.png";

let pendiente = null;

// jsPDF necesita los píxeles del logo y sus proporciones; se carga una sola vez y se reutiliza
export const cargarLogo = () => {
    pendiente ??= new Promise((resolve, reject) => {
        const imagen = new Image();
        imagen.onload = () => {
            const lienzo = document.createElement("canvas");
            lienzo.width = imagen.naturalWidth;
            lienzo.height = imagen.naturalHeight;
            lienzo.getContext("2d").drawImage(imagen, 0, 0);
            resolve({ dataUrl: lienzo.toDataURL("image/png"), ancho: imagen.naturalWidth, alto: imagen.naturalHeight });
        };
        imagen.onerror = () => {
            pendiente = null;
            reject(new Error("No se pudo cargar el logo de Jobsi"));
        };
        imagen.src = logo;
    });

    return pendiente;
};
