import api from "./axios";

export const getSlots = (page: number, limit: number) => api.get(`/availability?page=${page}&limit=${limit}`);
export const createSlot = (data: { date: string; startTime: string; endTime: string }) => api.post("/availability", data);
export const updateSlot = (id: string, data: { date: string; startTime: string; endTime: string }) => api.put(`/availability/${id}`, data);
export const deleteSlot = (id: string) => api.delete(`/availability/${id}`);