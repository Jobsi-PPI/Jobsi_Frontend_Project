const PanelSkeleton = () => (
    <div className="animate-pulse space-y-5" aria-busy="true" aria-label="Cargando panel">
        <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="h-10 w-10 rounded-xl bg-gray-200" />
                    <div className="mt-4 h-9 w-24 rounded bg-gray-200" />
                    <div className="mt-2 h-4 w-32 rounded bg-gray-100" />
                    <div className="mt-3 h-3 w-28 rounded bg-gray-100" />
                </div>
            ))}
        </div>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="h-80 rounded-2xl border border-gray-200 bg-white" />
            <div className="space-y-5">
                <div className="h-32 rounded-2xl border border-gray-200 bg-white" />
                <div className="h-48 rounded-2xl border border-gray-200 bg-white" />
            </div>
        </div>
    </div>
);

export default PanelSkeleton;
