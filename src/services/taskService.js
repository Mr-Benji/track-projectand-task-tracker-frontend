import api from "../api/api";
export const getAllTasks = () => api.get("/tasks/all");
export const getTasksById = (id) => api.get(`/tasks/${id}`);
export const deleteTask = (id) => api.delete(`/tasks/delete/${id}`);

export const createTask = (data) => api.post("/tasks/save", data);

export const getTasksByStatus = (status) => api.get("/tasks/by-status", { params: { status } });

export const changeTaskStatus = (taskId, status) =>
  api.patch(`/tasks/${taskId}/status`, null, { params: { status } });

export const getTasksBetween = (start, end) =>api.get("/tasks/between", { params: { start, end} });

export const getTaskStatsByStatus = () => api.get("/tasks/stats/by-status");