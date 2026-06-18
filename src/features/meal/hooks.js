import { useEffect, useState } from "react";
import { getTodayMeal, saveMeal } from "./api";

export function useMeal() {
  const [meal, setMeal] = useState({
    lunch: false,
    dinner: false,
  });

  useEffect(() => {
    fetchMeal();
  }, []);

  const fetchMeal = async () => {
    const res = await getTodayMeal();
    setMeal(res.data);
  };

  const updateMeal = async () => {
    await saveMeal(meal);
    alert("저장 완료");
  };

  return { meal, setMeal, updateMeal };
}