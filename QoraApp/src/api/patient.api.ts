import api from "./axios";

export const getPatientProfile = () =>
  api.get("/patients/profile");

export const updatePatientProfile = (data: {
  name: string;
  phone: string;
}) =>
  api.put("/patients/profile", data);