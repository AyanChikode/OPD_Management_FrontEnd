import API from "./api";

export const doctorLogin = (data) =>
  API.post("/auth/doctor/login", data);

export const adminLogin = (data) =>
  API.post("/auth/admin/login", data);

export const receptionLogin = (data) =>
  API.post("/auth/reception/login", data);