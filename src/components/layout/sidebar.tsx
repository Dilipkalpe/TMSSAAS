"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Database,
  CalendarCheck,
  FileText,
  Send,
  Route,
  Truck,
  UserCircle,
  Fuel,
  Receipt,
  FileSpreadsheet,
  CreditCard,
  Calculator,
  Percent,
  Landmark,
  AlertCircle,
  PiggyBank,
  Briefcase,
  Package,
  BarChart3,
  Bell,
  FolderOpen,
  Globe,
  Store,
  Settings,
  Shield,
  Crown,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MODULES } from "@/config/modules";
import { useAuthStore } from "@/stores/auth-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  Database,
  CalendarCheck,
  FileText,
  Send,
  Route,
  Truck,
  UserCircle,
  Fuel,
  Receipt,
  FileSpreadsheet,
  CreditCard,
  Calculator,
  Percent,
  Landmark,
  AlertCircle,
  PiggyBank,
  Briefcase,
  Package,
  BarChart3,
  Bell,
  FolderOpen,
  Globe,
  Store,
  Settings,
  Shield,
  Crown,
  LifeBuoy,
};

interface SidebarProps {
  collapsed: boolean;
}

export function Sidebar({ collapsed }: SidebarProps) {
  const pathname = usePathname();
  const { hasPermission } = useAuthStore();

  const visibleModules = MODULES.filter(
    (mod) => !mod.permission || hasPermission(mod.permission)
  );

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "fixed left-0 top-14 z-40 flex h-[calc(100vh-3.5rem)] flex-col border-r bg-sidebar text-sidebar-foreground transition-all duration-300",
          collapsed ? "w-16" : "w-60"
        )}
      >
        <ScrollArea className="flex-1 py-2">
          <nav className="flex flex-col gap-1 px-2">
            {visibleModules.map((mod) => {
              const Icon = iconMap[mod.icon] ?? LayoutDashboard;
              const isActive =
                pathname === mod.href ||
                pathname.startsWith(`/${mod.key}/`) ||
                mod.features?.some((f) => pathname.startsWith(f.href));

              const linkContent = (
                <Link
                  href={mod.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    collapsed && "justify-center px-2"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span className="truncate">{mod.label}</span>}
                </Link>
              );

              if (collapsed) {
                return (
                  <Tooltip key={mod.key}>
                    <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                    <TooltipContent side="right">{mod.label}</TooltipContent>
                  </Tooltip>
                );
              }

              return <div key={mod.key}>{linkContent}</div>;
            })}
          </nav>
        </ScrollArea>
      </aside>
    </TooltipProvider>
  );
}
