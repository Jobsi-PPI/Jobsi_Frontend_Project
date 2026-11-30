import { FiChevronRight } from "react-icons/fi";

import Chip from "../../components/Chip";
import AvatarIniciales from "../../components/AvatarIniciales";
import {
    ROL_ADMIN,
    nombreVisible,
    iniciales,
    tieneCalificacion,
    formatearCalificacion,
} from "../usuariosAdminUtils";

const ENCABEZADOS = ["Usuario", "Cédula", "Rol", "Estado", "Calificación"];

const FilaUsuario = ({ usuario, onSeleccionar }) => {
    const admin = usuario.rol === ROL_ADMIN;

    const abrirConTeclado = (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onSeleccionar(usuario);
    };

    return (
        <tr
            tabIndex={0}
            onClick={() => onSeleccionar(usuario)}
            onKeyDown={abrirConTeclado}
            className="cursor-pointer transition hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:outline-none"
        >
            <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                    <AvatarIniciales iniciales={iniciales(usuario)} semilla={usuario.documento} />
                    <div className="min-w-0">
                        <p className="truncate font-bold text-gray-900">{nombreVisible(usuario)}</p>
                        <p className="truncate text-sm text-gray-500">{usuario.email}</p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-3 text-gray-600">{usuario.documento}</td>
            <td className="px-6 py-3">
                <Chip tono={admin ? "azul" : "gris"}>{admin ? "Admin" : "Usuario"}</Chip>
            </td>
            <td className="px-6 py-3">
                <Chip tono={usuario.bloqueado ? "rojo" : "verde"}>{usuario.bloqueado ? "Suspendido" : "Activo"}</Chip>
            </td>
            <td className="px-6 py-3 font-semibold text-gray-900">
                {tieneCalificacion(usuario) ? `★ ${formatearCalificacion(usuario)}` : "Sin calificar"}
            </td>
            <td className="w-12 pr-6 text-gray-300">
                <FiChevronRight className="h-5 w-5" />
            </td>
        </tr>
    );
};

const TablaUsuarios = ({ usuarios, onSeleccionar }) => (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500">
                <tr>
                    {ENCABEZADOS.map((titulo) => (
                        <th key={titulo} scope="col" className="px-6 py-4">
                            {titulo}
                        </th>
                    ))}
                    <th scope="col" className="w-12">
                        <span className="sr-only">Ver detalle</span>
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {usuarios.map((usuario) => (
                    <FilaUsuario key={usuario.documento} usuario={usuario} onSeleccionar={onSeleccionar} />
                ))}
            </tbody>
        </table>
    </div>
);

export default TablaUsuarios;
