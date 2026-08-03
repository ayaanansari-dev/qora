import api from "./axios";

export const doctorLogin = (data: {
  email: string;
  password: string;
}) => api.post("/auth/doctor/login", data);

export const patientLogin = (data: {
  email: string;
  password: string;
}) => api.post("/auth/patient/login", data);