import api from "../api/api";
export const getAllWorkstations = () => api.get("/workstations/all");
export const createWorkstation = (data) => api.post("/workstations/save", data);
export const deleteWorkLog = (id) => api.delete(`/work-logs/delete/${id}`);