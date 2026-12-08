import api from "../api/api";
export const createWorkLog = (taskId, data) => api.post(`/work-logs/project`, data, { params: { taskId } });
export const getWorkLogsOfProject = (code) => api.get(`/work-logs/project/${code}`);
export const deleteWorkLog = (id) => api.delete(`/work-logs/delete/${id}`);