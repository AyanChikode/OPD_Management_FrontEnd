import API from "./api";

// GET ALL
export const getPatients = async () => {
  return await API.get("/patient/list");
};

// GET BY ID
export const getPatientById = async (id) => {
  return await API.get(`/patient/${id}`);
};

// CREATE
export const createPatient = async (data) => {
  return await API.post("/patient/register", data);
};

// UPDATE
export const updatePatient = async (id, data) => {
  return await API.put(`/patient/update/${id}`, data);
};

// DELETE
export const deletePatient = async (id) => {
  return await API.delete(`/patient/delete/${id}`);
};