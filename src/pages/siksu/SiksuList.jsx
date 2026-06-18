import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

export default function SiksuList() {
  const navigate = useNavigate();

  const list = [
    { id: 1, title: "React 시작하기" },
    { id: 2, title: "Spring Boot 연동" },
  ];

  return (
    <div className="board-wrap">
    <div className="board-header">
        <h2>게시판</h2>
        <button className="btn-write">
            글쓰기
        </button>
    </div>
    <div className="board-search">
        <input 
          className="input"
          type="text"
          name="searchKeyword"
          placeholder="검색어 입력"/>
        <button>검색</button>
    </div>

    <table className="board-table">
        <thead>
        <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
            <th>작성일</th>
            <th>조회수</th>
        </tr>
        </thead>

        <tbody>
        <tr>
            <td>100</td>
            <td>게시글 제목입니다.</td>
            <td>홍길동</td>
            <td>2026-06-18</td>
            <td>12</td>
        </tr>
        </tbody>
    </table>

    <div className="pagination">
        <button>이전</button>
        <button className="active">1</button>
        <button>2</button>
        <button>3</button>
        <button>4</button>
        <button>5</button>

        <button>다음</button>
    </div>

</div>
  );

}