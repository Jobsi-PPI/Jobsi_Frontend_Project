const PALETAS = [
    "bg-amber-100 text-amber-800",
    "bg-green-100 text-green-800",
    "bg-pink-100 text-pink-800",
    "bg-blue-100 text-blue-800",
    "bg-orange-100 text-orange-800",
    "bg-emerald-100 text-emerald-800",
];

const AvatarIniciales = ({ iniciales, semilla = 0, className = "h-11 w-11 text-sm" }) => (
    <span
        className={`flex shrink-0 items-center justify-center rounded-full font-bold ${PALETAS[Number(semilla) % PALETAS.length]} ${className}`}
    >
        {iniciales}
    </span>
);

export default AvatarIniciales;
