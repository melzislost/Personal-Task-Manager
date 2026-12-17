import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuthStore } from "../store/authStore";

export default function MainLayout() {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="app-shell">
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
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span>▦</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/tasks/new"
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

      <div className="main-area">
        <header className="topbar">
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
