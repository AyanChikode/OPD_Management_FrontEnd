import API from "./api";

export const getDoctors = async () => {
  return await API.get("/doctors/list");
};

export const addDoctor = async (data) => {
  return await API.post("/doctors/register", data);
};

export const deleteDoctor = async (id) => {
  return await API.delete(`/doctors/delete/${id}`);
};

export const updateDoctor = async (id, data) => {
  return await API.put(`/doctors/update/${id}`, data);
};