import apiClient from "../../services/apiClient";

export const getTodayMeal = () => {
  return apiClient.get("/meal/today");
};

export const saveMeal = (data) => {
  return apiClient.post("/meal", data);
};