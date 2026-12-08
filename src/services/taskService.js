import api from "../api/api";
export const getAllTasks = () => api.get("/tasks/all");
export const getAllTasksById = (id) => api.get(`/tasks/${id}`);
export const deleteTask = (id) => api.delete(`/tasks/delete/${id}`);

export const createTask = (data) => api.post("/tasks", data);

export const getTasksByStatus = (status) => api.get("/tasks/by-status", { params: { status } });

export const changeTaskStatus = (taskId, status) =>
  api.patch(`/tasks/${taskId}/status`, null, { params: { status } });

export const getsTasksBetween = (startDate, endDate) =>api.get("/tasks/between", { params: { startDate, endDate } });

export const getTaskStatsByStatus = () => api.get("/tasks/stats/by-status");