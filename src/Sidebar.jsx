import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Sidebar.css";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();

  const links = [
    { to: "/spell", label: "მართლმწერი", icon: "check_abc.png" },
    { to: "/compare", label: "ტექსტის შედარება", icon: "Aa.png" },
    { to: "/speech-to-text", label: "ხმა → ტექსტი", icon: "mic.png" },
    { to: "/text-to-speech", label: "ტექსტი → ხმა", icon: "sound.png" },
    { to: "/pdf", label: "PDF კონვერტაცია", icon: "folders.png" },
  ];
  const currentLink = links.find((link) => link.to === location.pathname);
  return (
    <>
      {/* MOBILE HEADER */}
      <div className="mobile-header">
        <div className="logo-wrapper">
          <img src="logo.png" alt="logo" className="logo" />
          <span className="logo-text">ENAGRAM</span>
        </div>

        <div className="burger" onClick={() => setOpen(!open)}>
          ☰
        </div>
      </div>

      <div className="mobile-bottom">
        <button
          className={`mobile-page-btn ${dropdownOpen ? "open" : ""}`}
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          {/* ICON LEFT */}
          <img src={currentLink?.icon} alt="" className="mobile-page-btn-icon" />

          {currentLink?.label}
          <img src="arrow-down.png" className="mobile-page-arrow" alt="arrow" />
        </button>

        {dropdownOpen && (
          <div className="mobile-dropdown">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="mobile-dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
                <img src={link.icon} alt="" className="mobile-dropdown-icon" />
                <span className="mobile-dropdown-label">{link.label}</span>
              </NavLink>
            ))}
          </div>
        )}
      </div>

      <aside className={`sidebar ${open ? "open" : ""}`}>
        {/* TOP */}
        <div className="sidebar-top">
          <div className="logo-wrapper">
            <img src="logo.png" alt="logo" className="logo" />
            <span className="logo-text">ENAGRAM</span>
          </div>
        </div>

        <img src="x2larrow.png" className="collapse-icon" onClick={() => setOpen(false)} />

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
    </>
  );
}
