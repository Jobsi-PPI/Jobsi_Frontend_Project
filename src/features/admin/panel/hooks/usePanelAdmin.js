import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../../../../context/AuthContext";
import { obtenerMetricas } from "../../../../services/adminServices/metricsService";

export const usePanelAdmin = () => {
    const { token } = useAuth();

    const [metricas, setMetricas] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const cargar = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            setMetricas(await obtenerMetricas(token));
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        cargar();
    }, [cargar]);

    return { metricas, loading, error, reintentar: cargar };
};
