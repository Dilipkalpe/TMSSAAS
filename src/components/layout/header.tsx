"use client";

import { useTheme } from "next-themes";
import {
  Bell,
  Building2,
  ChevronDown,
  GitBranch,
  Menu,
  Moon,
  Sun,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/stores/app-store";
import { GlobalSearch } from "@/components/layout/global-search";
import { UserMenu } from "@/components/layout/user-menu";
import { QuickActions } from "@/components/layout/quick-actions";

interface HeaderProps {
  onToggleSidebar: () => void;
  onToggleNotifications: () => void;
}

export function Header({ onToggleSidebar, onToggleNotifications }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const {
    tenant,
    companies,
    branches,
    currentCompany,
    currentBranch,
    setCurrentCompany,
    setCurrentBranch,
    notifications,
  } = useAppStore();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const companyBranches = branches.filter(
    (b) => b.companyId === currentCompany?.id
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center gap-4 border-b bg-background px-4">
      <Button variant="ghost" size="icon" onClick={onToggleSidebar} className="shrink-0">
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Truck className="h-4 w-4" />
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold leading-none">{tenant?.name ?? "TMS ERP"}</p>
          <p className="text-xs text-muted-foreground">Transport ERP</p>
        </div>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <GlobalSearch />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="hidden lg:flex gap-2 max-w-[180px]">
              <Building2 className="h-4 w-4 shrink-0" />
              <span className="truncate">{currentCompany?.name ?? "Select Company"}</span>
              <ChevronDown className="h-3 w-3 shrink-0 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Switch Company</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {companies.map((company) => (
              <DropdownMenuItem
                key={company.id}
                onClick={() => {
                  setCurrentCompany(company);
                  const defaultBranch = branches.find(
                    (b) => b.companyId === company.id && b.isDefault
                  ) ?? branches.find((b) => b.companyId === company.id);
                  if (defaultBranch) setCurrentBranch(defaultBranch);
                }}
              >
                <Building2 className="mr-2 h-4 w-4" />
                {company.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="hidden lg:flex gap-2 max-w-[160px]">
              <GitBranch className="h-4 w-4 shrink-0" />
              <span className="truncate">{currentBranch?.name ?? "Select Branch"}</span>
              <ChevronDown className="h-3 w-3 shrink-0 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Switch Branch</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {companyBranches.map((branch) => (
              <DropdownMenuItem key={branch.id} onClick={() => setCurrentBranch(branch)}>
                <GitBranch className="mr-2 h-4 w-4" />
                {branch.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <QuickActions />

        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        <Button variant="ghost" size="icon" className="relative" onClick={onToggleNotifications}>
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
              {unreadCount}
            </Badge>
          )}
        </Button>

        <UserMenu />
      </div>
    </header>
  );
}
