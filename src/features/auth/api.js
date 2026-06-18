import apiClient from "../../services/apiClient";

export const loginApi = async (data) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
};