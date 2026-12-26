import { useState } from "react";
import {NavLink,Outlet,useNavigate,} from "react-router-dom";

import { useAuthStore } from "../store/authStore";

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/login");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className={`app-shell ${menuOpen ? "menu-open" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✿</span>
          <span>taskly</span>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <NavLink
            to="/tasks"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span>▦</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/tasks/new"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span>＋</span>
            Create Task
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          {isAuthenticated && (
            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              Log Out
            </button>
          )}
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}

      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div>
            <p className="topbar-eyebrow">
              YOUR PERSONAL WORKSPACE
            </p>
            <h2>Let's get things done.</h2>
          </div>

          <span className="topbar-icon" aria-hidden="true">
            ✿
          </span>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
