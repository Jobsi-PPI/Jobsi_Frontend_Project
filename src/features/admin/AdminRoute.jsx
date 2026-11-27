import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { esAdmin } from "../../utils/roles";

// Solo mejora la experiencia: la protección real la hace el backend en cada /v1/admin/**
const AdminRoute = () => {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (!esAdmin(user)) return <Navigate to="/home" replace />;

    return <Outlet />;
};

export default AdminRoute;
