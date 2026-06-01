import API from "./api";

// GET ALL
export const getMedicines = async () => {

  return await API.get(
    "/medicines/list"
  );

};

// GET BY ID
export const getMedicineById = async (
  id
) => {

  return await API.get(
    `/medicines/${id}`
  );

};

// CREATE
export const createMedicine =
  async (data) => {

    return await API.post(
      "/medicines/register",
      data
    );

  };

// UPDATE
export const updateMedicine =
  async (id, data) => {

    return await API.put(
      `/medicines/update/${id}`,
      data
    );

  };

// DELETE
export const deleteMedicine =
  async (id) => {

    return await API.delete(
      `/medicines/delete/${id}`
    );

  };