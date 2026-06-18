import { useState } from "react";
import { useLogin } from "../../features/auth/hooks";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo_codelabs.png";

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error } = useLogin();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    const result = await login(form);

    if (result.success) {
      navigate("/siksu/list");
    }
  };

  return (
    <div className="center">
      <div className="card login-card">

        <div className="logo">
          <img
            src={logo}
            alt="logo"
            className="logo-img"
          />
          <span>
            SIKSU-TALK
          </span>
        </div>

        <div className="title">로그인</div>

        <div className="input-group">
          <input
            className="input"
            name="email"
            placeholder="아이디"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="input-group">
          <input
            className="input"
            type="password"
            placeholder="비밀번호"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <button onClick={handleLogin} disabled={loading} className="btn">
          {loading ? "로그인 중..." : "로그인"}
        </button>
        {/* 에러 메시지 */}
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="sub-links">
          <a href="#">이메일 찾기</a> | <a href="#">비밀번호 찾기</a>
        </div>
      </div>
    </div>
  );
}