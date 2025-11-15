import api from "./axiosInstance";

export const authService = {
  login: (data) => api.post("/Auth/login", data),
  register: (data) => api.post("/Auth/register", data),
};
