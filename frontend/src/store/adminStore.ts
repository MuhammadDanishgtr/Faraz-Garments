import { create } from "zustand";

interface AdminState {
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  logout: () => void;
  loadToken: () => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  token: null,
  isAuthenticated: false,
  setToken: (token: string) => {
    localStorage.setItem("admin_token", token);
    set({ token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem("admin_token");
    set({ token: null, isAuthenticated: false });
  },
  loadToken: () => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      set({ token, isAuthenticated: true });
    }
  },
}));
