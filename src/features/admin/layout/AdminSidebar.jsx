import { NavLink, Link } from "react-router-dom";
import { FiGrid, FiUsers, FiBriefcase, FiLogOut } from "react-icons/fi";

import { useAuth } from "../../../context/AuthContext";
import logoJobsi from "../../../assets/Jobsi_home_logo.png";

const ENLACES = [
    { to: "/admin", label: "Panel", icon: FiGrid, end: true },
    { to: "/admin/usuarios", label: "Usuarios", icon: FiUsers },
    { to: "/admin/jobs", label: "Jobs", icon: FiBriefcase },
];

// Los "!" son necesarios: index.css define estilos globales para <a> fuera de @layer y ganan sobre las utilidades
const claseEnlace = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl border-l-4 px-4 py-3 text-base font-semibold !no-underline transition ${
        isActive
            ? "border-[#ffb906] bg-white/15 !text-white"
            : "border-transparent !text-blue-200 hover:bg-white/10 hover:!text-white"
    }`;

const AdminSidebar = () => {
    const { user } = useAuth();
    const nombre = user?.nombre || "Administrador";

    return (
        <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col bg-[#1e3a8a] px-4 py-8 text-white">
            <div className="px-2">
                <img src={logoJobsi} alt="Jobsi" className="h-12 w-auto object-contain" />
                <span className="mt-3 inline-block rounded-full bg-[#ffb906] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1e3a8a]">
                    Administración
                </span>
            </div>

            <nav className="mt-10 flex flex-col gap-2" aria-label="Administración">
                {ENLACES.map((enlace) => (
                    <NavLink key={enlace.to} to={enlace.to} end={enlace.end} className={claseEnlace}>
                        <enlace.icon className="h-5 w-5" />
                        {enlace.label}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto flex flex-col gap-4">
                <div className="flex items-center gap-3 rounded-xl bg-white/15 px-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ffb906] font-bold text-[#1e3a8a]">
                        {nombre.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0 leading-tight">
                        <p className="truncate font-bold">{nombre}</p>
                        <p className="text-sm text-blue-200">Administrador</p>
                    </div>
                </div>

                <Link
                    to="/home"
                    className="flex items-center gap-3 px-4 py-2 text-sm font-semibold !text-white !no-underline transition hover:!text-[#ffb906]"
                >
                    <FiLogOut className="h-5 w-5 -scale-x-100" />
                    Volver a Jobsi
                </Link>
            </div>
        </aside>
    );
};

export default AdminSidebar;
