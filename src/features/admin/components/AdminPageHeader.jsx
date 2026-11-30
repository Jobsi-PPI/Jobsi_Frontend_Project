const AdminPageHeader = ({ titulo, descripcion, acciones }) => (
    <header className="flex items-start justify-between gap-6">
        <div>
            <h1 className="!text-4xl font-bold text-gray-900">{titulo}</h1>
            <p className="mt-1 text-gray-500">{descripcion}</p>
        </div>
        {acciones}
    </header>
);

export default AdminPageHeader;
