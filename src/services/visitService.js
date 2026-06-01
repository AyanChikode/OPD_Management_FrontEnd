import API from "./api";

// GET ALL
export const getVisits = async () => {
  return await API.get("/visits/list");
};

// GET BY ID
export const getVisitById = async (id) => {
  return await API.get(`/visits/${id}`);
};

// CREATE
export const createVisit = async (data) => {
  return await API.post("/visits/register", data);
};

// UPDATE
export const updateVisit = async (id, data) => {
  return await API.put(`/visits/update/${id}`, data);
};

// DELETE
export const deleteVisit = async (id) => {
  return await API.delete(`/visits/delete/${id}`);
};