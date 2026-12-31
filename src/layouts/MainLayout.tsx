import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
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
          <span className="brand-icon" aria-hidden="true">✿</span>
          <span>Taskly</span>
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
            <span aria-hidden="true">▦</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/tasks/new"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span aria-hidden="true">＋</span>
            Create Task
          </NavLink>
        </nav>

        <div className="sidebar-focus">
          <div className="focus-icon" aria-hidden="true">✧</div>

          <p className="focus-label">DAILY FOCUS</p>

          <h3>Make today count.</h3>

          <p className="focus-description">
            Small steps every day lead to big achievements.
          </p>

          <div className="focus-decoration" aria-hidden="true">
            <span>✿</span>
            <span>✧</span>
            <span>♡</span>
          </div>
        </div>

        <div className="sidebar-bottom">
          {isAuthenticated && (
            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              <span aria-hidden="true"></span>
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
            <span aria-hidden="true">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>

          <div>
            <p className="topbar-eyebrow">
              YOUR PERSONAL WORKSPACE
            </p>
            <h2>Let's get things done.</h2>
          </div>

          {isAuthenticated && (
            <div className="topbar-user">
              <span className="topbar-user-icon" aria-hidden="true">
                M
              </span>
              <span>Demo user</span>
            </div>
          )}
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
