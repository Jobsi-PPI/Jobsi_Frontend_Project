import { Routes, Route, Navigate } from "react-router-dom";

import AdminRoute from "./AdminRoute";
import AdminLayout from "./layout/AdminLayout";
import PanelAdmin from "./panel/PanelAdmin";
import UsuariosAdmin from "./usuarios/UsuariosAdmin";
import JobsAdmin from "./jobs/JobsAdmin";

// Se monta bajo /admin/* (ver Routes.jsx): las rutas de aquí son relativas a /admin
const AdminRoutes = () => (
    <Routes>
        <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
                <Route index element={<PanelAdmin />} />
                <Route path="usuarios" element={<UsuariosAdmin />} />
                <Route path="jobs" element={<JobsAdmin />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
        </Route>
    </Routes>
);

export default AdminRoutes;
