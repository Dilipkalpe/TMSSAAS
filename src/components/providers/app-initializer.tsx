"use client";

import { useEffect } from "react";
import { useAppStore } from "@/stores/app-store";
import { useAuthStore } from "@/stores/auth-store";
import type { Branch, Company, Notification, Permission, Tenant, User } from "@/types";
import { getAllEntities } from "@/config/entities";
import { MODULES } from "@/config/modules";
import { resolvePageConfig } from "@/lib/resolve-page-config";
import { getOrGenerateRecords } from "@/lib/mock-data";

function warmMockDataCache() {
  for (const entity of getAllEntities()) {
    getOrGenerateRecords(entity);
  }
  for (const mod of MODULES) {
    mod.features?.forEach((feature) => {
      const slug = feature.href.split("/").pop();
      if (slug) {
        const config = resolvePageConfig(mod.key, slug);
        if (config) getOrGenerateRecords(config);
      }
    });
  }
}

const MOCK_TENANT: Tenant = {
  id: "tenant-1",
  name: "TransLogix ERP",
  slug: "translogix",
  plan: {
    id: "plan-enterprise",
    name: "Enterprise",
    maxUsers: 100,
    maxCompanies: 10,
    maxBranches: 50,
    features: ["all"],
  },
  status: "active",
  createdAt: new Date().toISOString(),
};

const MOCK_COMPANIES: Company[] = [
  {
    id: "comp-1",
    tenantId: "tenant-1",
    name: "TransLogix Logistics Pvt Ltd",
    code: "TLL",
    gstin: "27AABCT1234F1Z5",
    city: "Mumbai",
    state: "Maharashtra",
    isDefault: true,
  },
  {
    id: "comp-2",
    tenantId: "tenant-1",
    name: "TransLogix Fleet Services",
    code: "TFS",
    gstin: "29AABCT5678G1Z2",
    city: "Bangalore",
    state: "Karnataka",
  },
];

const MOCK_BRANCHES: Branch[] = [
  {
    id: "branch-1",
    companyId: "comp-1",
    name: "Mumbai HQ",
    code: "MUM-HQ",
    city: "Mumbai",
    isDefault: true,
  },
  {
    id: "branch-2",
    companyId: "comp-1",
    name: "Pune Depot",
    code: "PUN-DEP",
    city: "Pune",
  },
  {
    id: "branch-3",
    companyId: "comp-2",
    name: "Bangalore Office",
    code: "BLR-OFF",
    city: "Bangalore",
    isDefault: true,
  },
];

const MOCK_USER: User = {
  id: "user-1",
  tenantId: "tenant-1",
  email: "admin@translogix.com",
  name: "Admin User",
  roleId: "role-admin",
  companyIds: ["comp-1", "comp-2"],
  branchIds: ["branch-1", "branch-2", "branch-3"],
  status: "active",
  lastLoginAt: new Date().toISOString(),
};

const ALL_PERMISSIONS: Permission[] = [
  "dashboard.view",
  "crm.view", "crm.create", "crm.edit", "crm.delete",
  "masters.view", "masters.create", "masters.edit", "masters.delete",
  "booking.view", "booking.create", "booking.edit", "booking.delete", "booking.approve",
  "lr.view", "lr.create", "lr.edit", "lr.delete",
  "dispatch.view", "dispatch.create", "dispatch.edit",
  "trip.view", "trip.create", "trip.edit", "trip.delete",
  "fleet.view", "fleet.create", "fleet.edit",
  "driver.view", "driver.create", "driver.edit",
  "fuel.view", "fuel.create", "fuel.edit",
  "expense.view", "expense.create", "expense.edit",
  "billing.view", "billing.create", "billing.edit",
  "payments.view", "payments.create",
  "accounting.view", "accounting.create", "accounting.edit",
  "gst.view", "tds.view", "outstanding.view", "provision.view",
  "hr.view", "hr.create", "hr.edit",
  "inventory.view", "inventory.create", "inventory.edit",
  "reports.view",
  "notifications.view",
  "documents.view", "documents.create",
  "settings.view", "settings.edit",
  "admin.view", "admin.edit",
  "subscription.view",
  "support.view",
];

export function AppInitializer({ children }: { children: React.ReactNode }) {
  const {
    setTenant,
    setCompanies,
    setBranches,
    setCurrentCompany,
    setCurrentBranch,
    setUser,
    setNotifications,
    currentCompany,
  } = useAppStore();
  const { setPermissions } = useAuthStore();

  useEffect(() => {
    warmMockDataCache();
    setTenant(MOCK_TENANT);
    setCompanies(MOCK_COMPANIES);
    setBranches(MOCK_BRANCHES);
    setUser(MOCK_USER);
    setPermissions(ALL_PERMISSIONS);

    if (!currentCompany) {
      setCurrentCompany(MOCK_COMPANIES[0]);
      setCurrentBranch(MOCK_BRANCHES[0]);
    }

    setNotifications([
      {
        id: "n1",
        title: "Booking Approved",
        message: "Booking #BK-2024-001 has been approved",
        type: "success",
        read: false,
        createdAt: new Date().toISOString(),
        link: "/booking/booking",
      },
      {
        id: "n2",
        title: "Vehicle Insurance Expiring",
        message: "MH-12-AB-1234 insurance expires in 7 days",
        type: "warning",
        read: false,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        link: "/fleet/insurance",
      },
      {
        id: "n3",
        title: "Payment Received",
        message: "₹1,50,000 received from ABC Corp",
        type: "info",
        read: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        link: "/payments",
      },
    ] satisfies Notification[]);
  }, [
    setTenant,
    setCompanies,
    setBranches,
    setCurrentCompany,
    setCurrentBranch,
    setUser,
    setNotifications,
    setPermissions,
    currentCompany,
  ]);

  return <>{children}</>;
}
