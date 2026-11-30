const FILAS = 6;

const JobsSkeleton = () => (
    <div
        className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white"
        aria-busy="true"
        aria-label="Cargando Jobs"
    >
        <div className="h-12 bg-gray-50" />
        <div className="divide-y divide-gray-100">
            {Array.from({ length: FILAS }, (_, i) => (
                <div key={i} className="flex items-center gap-6 px-6 py-4">
                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-56 rounded bg-gray-200" />
                        <div className="h-3 w-32 rounded bg-gray-100" />
                    </div>
                    <div className="h-4 w-40 rounded bg-gray-100" />
                    <div className="h-6 w-20 rounded-full bg-gray-100" />
                    <div className="h-4 w-20 rounded bg-gray-100" />
                    <div className="h-4 w-16 rounded bg-gray-200" />
                </div>
            ))}
        </div>
    </div>
);

export default JobsSkeleton;
