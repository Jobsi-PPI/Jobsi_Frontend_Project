export const ROL_ADMIN = "ADMIN";
export const ROL_USER = "USER";

export const nombreVisible = (usuario) => [usuario.nombre, usuario.primerApellido].filter(Boolean).join(" ");

export const iniciales = (usuario) =>
    [usuario.nombre, usuario.primerApellido].map((parte) => parte?.charAt(0) ?? "").join("").toUpperCase();

export const tieneCalificacion = (usuario) => usuario.valoracionConteo > 0;

export const formatearCalificacion = (usuario) => usuario.valoracionPromedio.toFixed(1);

export const formatearTelefono = (telefono) =>
    telefono?.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3") ?? "—";

export const normalizarTexto = (texto) =>
    String(texto)
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase();
