import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <Link to="/tasks">Tasks</Link> |{" "}
          <Link to="/tasks/new">New Task</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}