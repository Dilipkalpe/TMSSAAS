"use client";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { NotificationPanel } from "@/components/layout/notification-panel";
import { AppBreadcrumb } from "@/components/layout/breadcrumb";
import { ModuleSubNavWrapper } from "@/components/layout/module-sub-nav-wrapper";

export function ErpLayout({ children }: { children: React.ReactNode }) {
  const {
    sidebarCollapsed,
    toggleSidebar,
    notificationPanelOpen,
    toggleNotificationPanel,
    setNotificationPanelOpen,
  } = useAppStore();

  return (
    <div className="min-h-screen bg-background">
      <Header
        onToggleSidebar={toggleSidebar}
        onToggleNotifications={toggleNotificationPanel}
      />
      <Sidebar collapsed={sidebarCollapsed} />
      <NotificationPanel
        open={notificationPanelOpen}
        onClose={() => setNotificationPanelOpen(false)}
      />

      <main
        className={cn(
          "pt-14 transition-all duration-300 min-h-screen",
          sidebarCollapsed ? "pl-16" : "pl-60",
          notificationPanelOpen && "pr-80"
        )}
      >
        <div className="p-4 md:p-6 space-y-4">
          <AppBreadcrumb />
          <ModuleSubNavWrapper />
          {children}
        </div>
      </main>
    </div>
  );
}
