import { useState } from "react";

export default function SiksuForm() {
  const [form, setForm] = useState({ title: "", content: "" });

  return (
    <div className="container">
      <div className="card">
        <div className="title">글 작성</div>

        <div className="input-group">
          <input
            className="input"
            placeholder="제목"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div className="input-group">
          <textarea
            className="input"
            rows="5"
            placeholder="내용"
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
        </div>

        <button className="btn">저장</button>
      </div>
    </div>
  );
}