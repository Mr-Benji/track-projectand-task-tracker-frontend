import api from "../api/api";
export const getallWorkstations = () => api.get("/workstations/all");
export const createAWorkstations = (data) => api.post("/workstations", data);
export const updateWorkstation = (id, data) => api.put(`/workstations/update/${id}`, data);
export const deleteWorkstation = (id) => api.delete(`/workstations/delete/${id}`);

export const getFreeWorkstations = () => api.get("/workstations/free");