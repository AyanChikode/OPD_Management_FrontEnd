import axios from "axios";

const BASE_URL = "http://localhost:8080/email";

export const sendOtp = async (email) => {
  return await axios.post(`${BASE_URL}/send`, {
    to: email,
  });
};

export const verifyOtp = async (email, otp) => {
  return await axios.post(`${BASE_URL}/verify-email-otp`, {
    email,
    otp,
  });
};