import api from "../apiService";

const conToken = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

export const listarJobsAdmin = async (token) => {
    const response = await api.get("/v1/admin/jobs", conToken(token));
    return response.data;
};

export const cancelarJob = async (jobId, token) => {
    const response = await api.patch(`/v1/admin/jobs/${jobId}/cancel`, null, conToken(token));
    return response.data;
};

export const eliminarJob = async (jobId, token) => {
    await api.delete(`/v1/admin/jobs/${jobId}`, conToken(token));
};
