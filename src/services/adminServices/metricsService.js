import api from "../apiService";

export const obtenerMetricas = async (token) => {
    const response = await api.get("/v1/admin/metrics", { headers: { Authorization: `Bearer ${token}` } });
    return response.data;
};
