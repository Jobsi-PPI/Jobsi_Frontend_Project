const AdminPageHeader = ({ titulo, descripcion }) => (
    <header>
        <h1 className="!text-4xl font-bold text-gray-900">{titulo}</h1>
        <p className="mt-1 text-gray-500">{descripcion}</p>
    </header>
);

export default AdminPageHeader;
