import apiClient from "../../services/apiClient";

export const companyListApi = async (data) => {
  const response = await apiClient.post("/company/list", data);
  return response.data;
};