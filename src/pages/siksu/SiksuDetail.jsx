import { useNavigate } from "react-router-dom";

export default function SiksuDetail() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <div className="title">게시글 제목</div>

        <p>게시글 내용입니다.</p>

        <div className="flex-between" style={{ marginTop: "20px" }}>
          <button className="btn small" onClick={() => navigate("/list")}>
            목록
          </button>

          <button className="btn small" onClick={() => navigate("/edit/1")}>
            수정
          </button>
        </div>
      </div>
    </div>
  );
}