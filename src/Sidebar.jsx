import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const links = [
    { to: "/spell", label: "მართლმწერი", icon: "check_abc.png" },
    { to: "/compare", label: "ტექსტის შედარება", icon: "Aa.png" },
    { to: "/speech-to-text", label: "ხმა → ტექსტი", icon: "mic.png" },
    { to: "/text-to-speech", label: "ტექსტი → ხმა", icon: "sound.png" },
    { to: "/pdf", label: "PDF კონვერტაცია", icon: "folders.png" },
  ];

  return (
    <aside className="sidebar">

      {/* TOP */}
      <div className="sidebar-top">
        <div className="logo-wrapper">
          <img src="logo.png" alt="logo" className="logo" />
          <span className="logo-text">ENAGRAM</span>
        </div>

      </div>
        <img src="x2larrow.png" className="collapse-icon" />


      {/* NAVIGATION */}
      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to}>
              {({ isActive }) => (
                <>
                  {isActive && <span className="active-bg top"></span>}

                  <div className="nav-content">
                    <img src={link.icon} className="nav-icon" />
                    <span className="link-text">{link.label}</span>
                  </div>

                  {isActive && <span className="active-bg bottom"></span>}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>


      {/* USER */}
      <div className="sidebar-bottom">
        <img src="user.png" className="user-avatar" />
        <span className="user-name">Username</span>
        <span className="user-menu">...</span>
      </div>

    </aside>
  );
}