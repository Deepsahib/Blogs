import api from "../api/axios.js";

export const registerUser = async (data) => {
  const response = await api.post("/api/v1/auth/register", data);
  return response;
};

export const loginUserService = async (data) => {
  const response = await api.post("/api/v1/auth/login", data, {
    withCredentials: true,
  });
  return response;
};

export const getUserProfileService = async () => {
  const response = await api.get("api/v1/user/getProfile");
  return response;
};

export const resetPasswordService = async (email) => {
  const response = await api.post("api/v1/auth/forgot-password", { email: email });
  return response;
};

export const checkResetPasswordService = async (token) => {
  const response = await api.post(`api/v1/auth/reset-password/${token}`);
  return response.data;
};

export const sendResestPasswordService = async (data, token) => {
  const response = await api.post(`api/v1/auth/resetPasswords/${token}`, data);
  return response.data;
};

export const getMeService=async()=>{
  const response=await api.get("api/v1/user/getMe");
  console.log("response is ",response);
}

export const handleLogoutService=async()=>{
  const response=await api.post("api/v1/auth/logout",{withCredentials:true});
  return response.data
}