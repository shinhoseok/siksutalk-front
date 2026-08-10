import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo_codelabs.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menus = [
    {
      title: "사용자관리",
      children: [
        {
          title: "사용자관리",
          path: "/user/list"
        },
        {
          title: "질문게시판",
          path: "/board"
        }
      ]
    }
  ];
  return (
    <>
      <header className="header">
        <div className="logo">
          <img src={logo} alt="logo" className="logo-img"/>
          <span>SIKSU-TALK</span>
        </div>
        <nav className="gnb">
          {menus.map((menu) => (
            <div className="menu-item" key={menu.title}>
              <span>{menu.title}</span>
              <div className="submenu">
                {menu.children.map((sub) => (
                  <Link key={sub.title} to={sub.path}>{sub.title}</Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <button className="mobile-btn" onClick={() => setOpen(!open)}>☰</button>
      </header>
      {open && (
        <div className="mobile-menu">
          {menus.map((menu) => (
            <div key={menu.title}>
              <div className="mobile-title">{menu.title}</div>
              {menu.children.map((sub) => (
                <Link key={sub.title} to={sub.path}>{sub.title}</Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </>
  );
}