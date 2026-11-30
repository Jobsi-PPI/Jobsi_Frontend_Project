import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => (
    <div className="flex min-h-screen bg-[#f4f6fb] text-gray-900">
        <AdminSidebar />
        <main className="min-w-0 flex-1 px-10 py-10">
            <Outlet />
        </main>
    </div>
);

export default AdminLayout;
