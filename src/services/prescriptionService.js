import API from "./api";

// GET ALL
export const getPrescriptions = async () => {
  return await API.get("/prescriptions/list");
};

// GET BY ID
export const getPrescriptionById = async (id) => {
  return await API.get(`/prescriptions/${id}`);
};

// CREATE
export const createPrescription = async (data) => {
  return await API.post(
    "/prescriptions/register",
    data
  );
};

// UPDATE
export const updatePrescription = async (
  id,
  data
) => {
  return await API.put(
    `/prescriptions/update/${id}`,
    data
  );
};
// DELETE
export const deletePrescription = async (id) => {

  return await API.delete(
    `/prescriptions/delete/${id}`
  );

};