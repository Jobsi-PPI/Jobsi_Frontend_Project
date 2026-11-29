import PanelLateral from "../../components/PanelLateral";
import Chip from "../../components/Chip";
import AvatarIniciales from "../../components/AvatarIniciales";
import EstadoBadge from "../../../../components/ui/EstadoBadge";
import { formatearFechaCorta } from "../../../../utils/formatUtils";
import {
    ROL_ADMIN,
    ROL_USER,
    nombreVisible,
    iniciales,
    tieneCalificacion,
    formatearCalificacion,
    formatearTelefono,
} from "../usuariosAdminUtils";

const Cifra = ({ valor, etiqueta }) => (
    <div className="rounded-2xl bg-slate-50 px-4 py-3">
        <p className="text-2xl font-bold text-[#1e3a8a]">{valor}</p>
        <p className="text-sm text-gray-600">{etiqueta}</p>
    </div>
);

const Dato = ({ etiqueta, valor }) => (
    <div className="flex items-center justify-between border-b border-gray-100 py-3">
        <dt className="text-gray-500">{etiqueta}</dt>
        <dd className="font-semibold text-gray-900">{valor}</dd>
    </div>
);

const OPCIONES_ROL = [
    { valor: ROL_USER, etiqueta: "Usuario" },
    { valor: ROL_ADMIN, etiqueta: "Administrador" },
];

// Los "!" son necesarios: index.css define estilos globales para <button> fuera de @layer y ganan sobre las utilidades
const DetalleUsuario = ({
    panel,
    onClose,
    usuario,
    esPropio,
    detalle,
    procesando,
    onCambiarRol,
    onAlternarSuspension,
    onEliminar,
}) => {
    const suspendido = usuario?.bloqueado;

    const pie = usuario && (
        <>
            <div className="flex gap-3">
                <button
                    type="button"
                    onClick={onAlternarSuspension}
                    disabled={esPropio || procesando}
                    className={`!flex-1 !rounded-xl !border !py-3 !font-bold transition disabled:!cursor-not-allowed disabled:!opacity-50 ${
                        suspendido
                            ? "!border-[#1e3a8a] !bg-[#1e3a8a] !text-white hover:!bg-[#1b347c]"
                            : "!border-red-200 !bg-white !text-red-600 hover:!bg-red-50"
                    }`}
                >
                    {suspendido ? "Reactivar cuenta" : "Suspender cuenta"}
                </button>
                <button
                    type="button"
                    onClick={onEliminar}
                    disabled={esPropio || procesando}
                    className="!flex-1 !rounded-xl !border-0 !bg-red-600 !py-3 !font-bold !text-white transition hover:!bg-red-700 disabled:!cursor-not-allowed disabled:!opacity-50"
                >
                    Eliminar
                </button>
            </div>
            {esPropio && (
                <p className="mt-2 text-center text-sm text-gray-500">No puedes suspender ni eliminar tu propia cuenta.</p>
            )}
        </>
    );

    return (
        <PanelLateral
            isOpen={panel.isOpen}
            closing={panel.closing}
            opening={panel.opening}
            onClose={onClose}
            titulo="Detalle de usuario"
            pie={pie}
        >
            {usuario && (
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <AvatarIniciales
                            iniciales={iniciales(usuario)}
                            semilla={usuario.documento}
                            className="h-16 w-16 text-xl"
                        />
                        <div className="min-w-0">
                            <h3 className="truncate text-2xl font-bold text-gray-900">{nombreVisible(usuario)}</h3>
                            <p className="truncate text-gray-500">{usuario.email}</p>
                            <div className="mt-1 flex gap-2">
                                <Chip tono={usuario.rol === ROL_ADMIN ? "azul" : "gris"}>
                                    {usuario.rol === ROL_ADMIN ? "Admin" : "Usuario"}
                                </Chip>
                                <Chip tono={suspendido ? "rojo" : "verde"}>{suspendido ? "Suspendido" : "Activo"}</Chip>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <Cifra valor={detalle?.publicados ?? "—"} etiqueta="Publicados" />
                        <Cifra valor={detalle?.tomados ?? "—"} etiqueta="Tomados" />
                        <Cifra
                            valor={tieneCalificacion(usuario) ? formatearCalificacion(usuario) : "—"}
                            etiqueta="Calificación"
                        />
                    </div>

                    <dl>
                        <Dato etiqueta="Cédula" valor={usuario.documento} />
                        <Dato etiqueta="Celular" valor={formatearTelefono(usuario.telefono)} />
                    </dl>

                    <section>
                        <h4 className="mb-2 font-bold text-gray-900">Rol</h4>
                        <div className="grid grid-cols-2 gap-1 rounded-xl bg-gray-100 p-1">
                            {OPCIONES_ROL.map((opcion) => {
                                const activa = usuario.rol === opcion.valor;

                                return (
                                    <button
                                        key={opcion.valor}
                                        type="button"
                                        aria-pressed={activa}
                                        disabled={esPropio || procesando}
                                        onClick={() => onCambiarRol(opcion.valor)}
                                        className={`!rounded-lg !border-0 !py-2.5 !font-semibold transition disabled:!cursor-not-allowed ${
                                            activa
                                                ? "!bg-white !text-[#1e3a8a] shadow-sm"
                                                : "!bg-transparent !text-gray-500 hover:!text-gray-800"
                                        }`}
                                    >
                                        {opcion.etiqueta}
                                    </button>
                                );
                            })}
                        </div>
                        {esPropio && <p className="mt-2 text-sm text-gray-500">No puedes cambiar tu propio rol.</p>}
                    </section>

                    <section>
                        <h4 className="mb-2 font-bold text-gray-900">Jobs recientes</h4>
                        {!detalle && <div className="h-12 animate-pulse rounded-xl bg-gray-100" />}
                        {detalle?.recientes.length === 0 && (
                            <p className="text-sm text-gray-500">Todavía no ha publicado Jobs.</p>
                        )}
                        <ul className="divide-y divide-gray-100">
                            {detalle?.recientes.map((job) => (
                                <li key={job.id} className="flex items-center justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <p className="truncate font-semibold text-gray-900">{job.titulo}</p>
                                        <p className="text-sm text-gray-500">
                                            Publicado · {formatearFechaCorta(job.fechaPublicacion)}
                                        </p>
                                    </div>
                                    <EstadoBadge estado={job.estado} />
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            )}
        </PanelLateral>
    );
};

export default DetalleUsuario;
