import { create } from "zustand";
import type { Permission } from "@/types";

interface AuthState {
  permissions: Permission[];
  hasPermission: (permission: Permission) => boolean;
  setPermissions: (permissions: Permission[]) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  permissions: [],
  hasPermission: (permission) => get().permissions.includes(permission),
  setPermissions: (permissions) => set({ permissions }),
}));
