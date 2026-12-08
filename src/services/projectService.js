import api from "../api/api";
export const getAllProjects = () => api.get("/projects/all");
export const createProject = (data) => api.post("/projects/save", data);
export const updateProject = (id, data) => api.put(`/projects/update/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/delete/${id}`);
export const getProjectsByDepartment = (department) => api.get("/projects/by-department", { params: { department } });
export const getProjectsOfMember = (memberId) => api.get(`/projects/of-member/${memberId}`);