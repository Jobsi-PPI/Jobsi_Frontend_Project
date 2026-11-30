import api from "../apiService";

export const listarPostulacionesAdmin = async (token) => {
    const response = await api.get("/v1/admin/requests", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};
