import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.ts";

export default function MainLayout() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          {token ? (
            <>
              <Link to="/tasks">Tasks</Link> |{" "}
              <Link to="/tasks/new">New Task</Link> |{" "}
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}