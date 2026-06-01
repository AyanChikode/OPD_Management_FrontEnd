export const getRole = () => {
  return localStorage.getItem("role");
};

export const isAdmin = () => {
  return getRole() === "ADMIN";
};

export const isDoctor = () => {
  return getRole() === "DOCTOR";
};

export const isReception = () => {
  return getRole() === "RECEPTION";
};