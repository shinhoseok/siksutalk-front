// pages/FindPassword.jsx
export default function FindPassword() {
  return (
    <div className="container">
      <div className="card">
        <h2>비밀번호 찾기</h2>
        <input placeholder="아이디" />
        <input placeholder="이메일" />
        <button>비밀번호 재설정</button>
      </div>
    </div>
  );
}