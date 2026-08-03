import api from "./axios";

export const getAppointments = (page: number, limit: number) => api.get(`/appointments/doctor?page=${page}&limit=${limit}`);
export const createAppointment = (data: { availabilitySlotId: string }) => api.post("/appointments", data);
export const getPatientAppointments = (page: number, limit: number) => api.get(`/appointments/patient?page=${page}&limit=${limit}`);
export const cancelAppointment = (id: number) => api.patch(`/appointments/${id}/cancel`);