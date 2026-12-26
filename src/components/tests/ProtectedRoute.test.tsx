import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute";
import { useAuthStore } from "../../store/authStore";

describe("ProtectedRoute", () => {
  beforeEach(() => {
    useAuthStore.setState({
      isAuthenticated: false,
      token: null,
    });
  });

  it("redirects unauthenticated users to the login page", () => {
    render(
      <MemoryRouter initialEntries={["/tasks"]}>
        <Routes>
          <Route path="/login" element={<p>Login Page</p>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/tasks" element={<p>Tasks Dashboard</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Login Page")).toBeInTheDocument();
    expect(screen.queryByText("Tasks Dashboard")).not.toBeInTheDocument();
  });

  it("allows authenticated users to access protected pages", () => {
    useAuthStore.setState({
      isAuthenticated: true,
      token: "taskly-demo-token",
    });

    render(
      <MemoryRouter initialEntries={["/tasks"]}>
        <Routes>
          <Route path="/login" element={<p>Login Page</p>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/tasks" element={<p>Tasks Dashboard</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Tasks Dashboard")).toBeInTheDocument();
    expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
  });
});
