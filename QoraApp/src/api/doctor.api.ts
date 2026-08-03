import api from "./axios";

export const getDoctorProfile = () => api.get("/doctors/profile");

export const updateDoctorProfile = (data: {
  name: string;
  phone: string;
  experience: number;
  specialization: string;
}) => api.put("/doctors/profile", data);
export const searchDoctors = (
  page = 1,
  limit = 10,
  name = "",
  specialization = "",
  availableDate = ""
) =>
  api.get("/doctors/search", {
    params: {
      page,
      limit,
      name,
      specialization,
      availableDate,
    },
  });

  export const getDoctorById = (id: number) =>
  api.get(`/doctors/${id}`);