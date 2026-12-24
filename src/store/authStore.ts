import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: sessionStorage.getItem("token"),

  isAuthenticated: Boolean(sessionStorage.getItem("token")),

  login: (token) => {
    sessionStorage.setItem("token", token);

    set({
      token: token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    sessionStorage.removeItem("token");

    set({
      token: null,
      isAuthenticated: false,
    });
  },
}));
