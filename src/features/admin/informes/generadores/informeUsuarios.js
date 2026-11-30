import { crearInforme } from "../pdf/plantillaPdf";
import { COLORES } from "../pdf/pdfTema";
import { ROL_ADMIN, nombreVisible, tieneCalificacion, formatearCalificacion } from "../../usuarios/usuariosAdminUtils";

const numero = (valor) => valor.toLocaleString("es-CO");

const COLOR_ESTADO = { Suspendido: [220, 38, 38], Activo: [21, 128, 61] };
const COLOR_ROL = { Admin: COLORES.azul };

export const generarInformeUsuarios = async ({ usuarios, filtros, admin, limite }) => {
    const informe = await crearInforme({
        titulo: "Informe de usuarios",
        descripcion: `Listado de usuarios (${numero(usuarios.length)} ${usuarios.length === 1 ? "registro" : "registros"})`,
        admin,
        filtros,
        orientacion: "landscape",
    });

    const suspendidos = usuarios.filter((usuario) => usuario.bloqueado).length;

    informe.agregarTarjetas([
        { valor: numero(usuarios.length), etiqueta: "Usuarios listados" },
        { valor: numero(usuarios.length - suspendidos), etiqueta: "Activos" },
        { valor: numero(suspendidos), etiqueta: "Suspendidos" },
        { valor: numero(usuarios.filter((usuario) => usuario.rol === ROL_ADMIN).length), etiqueta: "Administradores" },
    ]);

    informe.agregarTabla({
        columnas: [
            { encabezado: "Nombre" },
            { encabezado: "Correo" },
            { encabezado: "Cédula", ancho: 30 },
            { encabezado: "Rol", ancho: 24, color: (valor) => COLOR_ROL[valor] },
            { encabezado: "Estado", ancho: 28, color: (valor) => COLOR_ESTADO[valor] },
            { encabezado: "Calificación", ancho: 32, alineacion: "right" },
        ],
        filas: usuarios.map((usuario) => [
            nombreVisible(usuario),
            usuario.email,
            usuario.documento,
            usuario.rol === ROL_ADMIN ? "Admin" : "Usuario",
            usuario.bloqueado ? "Suspendido" : "Activo",
            tieneCalificacion(usuario) ? formatearCalificacion(usuario) : "Sin calificar",
        ]),
    });

    if (limite) {
        informe.agregarNota(
            `La lista cargada se limita a ${numero(limite.cargados)} de ${numero(limite.total)} usuarios; el informe no incluye el resto.`,
        );
    }

    informe.guardar("jobsi-informe-usuarios");
};
