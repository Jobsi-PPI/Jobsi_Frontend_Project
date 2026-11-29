import api from "../apiService";

export const listarJobsAdmin = async (token) => {
    const response = await api.get("/v1/admin/jobs", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};
