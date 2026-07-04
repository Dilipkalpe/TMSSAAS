import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Branch, Company, Notification, Tenant, User } from "@/types";

interface AppState {
  tenant: Tenant | null;
  companies: Company[];
  branches: Branch[];
  currentCompany: Company | null;
  currentBranch: Branch | null;
  user: User | null;
  notifications: Notification[];
  sidebarCollapsed: boolean;
  notificationPanelOpen: boolean;
  favorites: string[];
  recentActivities: { id: string; label: string; href: string; timestamp: string }[];

  setTenant: (tenant: Tenant) => void;
  setCompanies: (companies: Company[]) => void;
  setBranches: (branches: Branch[]) => void;
  setCurrentCompany: (company: Company) => void;
  setCurrentBranch: (branch: Branch) => void;
  setUser: (user: User) => void;
  setNotifications: (notifications: Notification[]) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleNotificationPanel: () => void;
  setNotificationPanelOpen: (open: boolean) => void;
  addFavorite: (href: string) => void;
  removeFavorite: (href: string) => void;
  addRecentActivity: (activity: { label: string; href: string }) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      tenant: null,
      companies: [],
      branches: [],
      currentCompany: null,
      currentBranch: null,
      user: null,
      notifications: [],
      sidebarCollapsed: false,
      notificationPanelOpen: false,
      favorites: [],
      recentActivities: [],

      setTenant: (tenant) => set({ tenant }),
      setCompanies: (companies) => set({ companies }),
      setBranches: (branches) => set({ branches }),
      setCurrentCompany: (company) => set({ currentCompany: company }),
      setCurrentBranch: (branch) => set({ currentBranch: branch }),
      setUser: (user) => set({ user }),
      setNotifications: (notifications) => set({ notifications }),
      markNotificationRead: (id) =>
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }),
      markAllNotificationsRead: () =>
        set({
          notifications: get().notifications.map((n) => ({ ...n, read: true })),
        }),
      toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      toggleNotificationPanel: () =>
        set({ notificationPanelOpen: !get().notificationPanelOpen }),
      setNotificationPanelOpen: (open) => set({ notificationPanelOpen: open }),
      addFavorite: (href) => {
        const favorites = get().favorites;
        if (!favorites.includes(href)) {
          set({ favorites: [...favorites, href] });
        }
      },
      removeFavorite: (href) =>
        set({ favorites: get().favorites.filter((f) => f !== href) }),
      addRecentActivity: (activity) => {
        const entry = {
          id: `${Date.now()}`,
          ...activity,
          timestamp: new Date().toISOString(),
        };
        set({
          recentActivities: [entry, ...get().recentActivities.slice(0, 19)],
        });
      },
    }),
    {
      name: "tms-app-store",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        favorites: state.favorites,
        recentActivities: state.recentActivities,
      }),
    }
  )
);
