import API from "./api";

// GET ALL
export const getDiagnostics =
  async () => {

    return await API.get(
      "/diagnostics/list"
    );

  };

// GET BY ID
export const getDiagnosticById =
  async (id) => {

    return await API.get(
      `/diagnostics/${id}`
    );

  };

// CREATE
export const createDiagnostic =
  async (data) => {

    return await API.post(
      "/diagnostics/register",
      data
    );

  };

// UPDATE
export const updateDiagnostic =
  async (id, data) => {

    return await API.put(
      `/diagnostics/${id}`,
      data
    );

  };

// DELETE
export const deleteDiagnostic =
  async (id) => {

    return await API.delete(
      `/diagnostics/${id}`
    );

  };