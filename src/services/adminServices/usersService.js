import api from "../apiService";

const conToken = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

export const listarUsuarios = async ({ size }, token) => {
    const response = await api.get("/v1/admin/users", { ...conToken(token), params: { size } });
    return response.data;
};

export const bloquearUsuario = async (documento, token) => {
    const response = await api.patch(`/v1/admin/users/${documento}/block`, null, conToken(token));
    return response.data;
};

export const desbloquearUsuario = async (documento, token) => {
    const response = await api.patch(`/v1/admin/users/${documento}/unblock`, null, conToken(token));
    return response.data;
};

export const cambiarRolUsuario = async (documento, rol, token) => {
    const response = await api.patch(`/v1/admin/users/${documento}/role`, { rol }, conToken(token));
    return response.data;
};

export const eliminarUsuario = async (documento, token) => {
    await api.delete(`/v1/admin/users/${documento}`, conToken(token));
};
