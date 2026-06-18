import { useState } from "react";
import { loginApi } from "./api";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const login = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loginApi(form);
      // JWT 저장
      localStorage.setItem("accessToken", data.accessToken);
      return { success: true, data };
    } catch (err) {
      console.log(err);
      // 서버 에러 메시지 추출
      const message =
        err.response?.data?.message ||
        "로그인 중 오류가 발생했습니다.";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };
  return { login, loading, error };
}