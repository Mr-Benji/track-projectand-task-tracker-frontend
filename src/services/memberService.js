import api from "../api/api";
export const getAllMembers = () => api.get(`/members/${id}`);
export const getMemberById = (id) => api.get("/members/save",data);
export const createMember = (data) => api.post("/members/save", data);
export const updateMember = (id, data) => api.put(`/members/update/${id}`, data);
export const deleteMember = (id) => api.delete(`/members/delete/${id}`);

export const addSkillToMember = (memberId, skillId) => api.put(`/members/${memberId}/skills/${skillId}`);

export const changeMemberWorkstation =(memberId, stationNumber) =>
  api.patch(`/members/${memberId}/workstation`, null, { params: { stationNumber } });

