import type { ModuleConfig, ModuleFeature } from "@/types";
import { MASTER_ENTITIES } from "./entities";

const REPORT_FEATURES: ModuleFeature[] = [
  { key: "booking", label: "Booking Reports", href: "/reports/booking" },
  { key: "lr", label: "LR Reports", href: "/reports/lr" },
  { key: "trip", label: "Trip Reports", href: "/reports/trip" },
  { key: "fleet", label: "Fleet Reports", href: "/reports/fleet" },
  { key: "fuel", label: "Fuel Reports", href: "/reports/fuel" },
  { key: "driver", label: "Driver Reports", href: "/reports/driver" },
  { key: "payroll", label: "Payroll Reports", href: "/reports/payroll" },
  { key: "accounting", label: "Accounting Reports", href: "/reports/accounting" },
  { key: "gst", label: "GST Reports", href: "/reports/gst" },
  { key: "outstanding", label: "Outstanding Reports", href: "/reports/outstanding" },
  { key: "dashboard", label: "Dashboard Reports", href: "/reports/dashboard" },
];

export const MODULES: ModuleConfig[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: "LayoutDashboard",
    href: "/dashboard",
    permission: "dashboard.view",
  },
  {
    key: "crm",
    label: "CRM",
    icon: "Users",
    href: "/crm",
    permission: "crm.view",
    features: [
      { key: "leads", label: "Leads", href: "/crm/leads" },
      { key: "opportunities", label: "Opportunities", href: "/crm/opportunities" },
      { key: "contacts", label: "Contacts", href: "/crm/contacts" },
      { key: "activities", label: "Activities", href: "/crm/activities" },
    ],
  },
  {
    key: "masters",
    label: "Masters",
    icon: "Database",
    href: "/masters",
    permission: "masters.view",
    entities: MASTER_ENTITIES,
  },
  {
    key: "booking",
    label: "Booking",
    icon: "CalendarCheck",
    href: "/booking/booking",
    permission: "booking.view",
    features: [
      { key: "list", label: "Booking List", href: "/booking/booking" },
      { key: "approval", label: "Booking Approval", href: "/booking/approval" },
      { key: "tracking", label: "Booking Tracking", href: "/booking/tracking" },
      { key: "expenses", label: "Booking Expenses", href: "/booking/expenses" },
      { key: "profit", label: "Booking Profit", href: "/booking/profit" },
      { key: "documents", label: "Booking Documents", href: "/booking/documents" },
    ],
  },
  {
    key: "lr",
    label: "LR Management",
    icon: "FileText",
    href: "/lr/lr",
    permission: "lr.view",
    features: [
      { key: "list", label: "LR List", href: "/lr/lr" },
      { key: "generate", label: "Generate LR", href: "/lr/generate" },
      { key: "manual", label: "Manual LR", href: "/lr/manual" },
      { key: "print", label: "LR Print", href: "/lr/print" },
      { key: "pod", label: "POD Upload", href: "/lr/pod" },
      { key: "delivery", label: "Delivery Confirmation", href: "/lr/delivery" },
      { key: "tracking", label: "LR Tracking", href: "/lr/tracking" },
    ],
  },
  {
    key: "dispatch",
    label: "Dispatch",
    icon: "Send",
    href: "/dispatch",
    permission: "dispatch.view",
    features: [
      { key: "planning", label: "Dispatch Planning", href: "/dispatch/planning" },
      { key: "allocation", label: "Vehicle Allocation", href: "/dispatch/allocation" },
      { key: "monitoring", label: "Dispatch Monitoring", href: "/dispatch/monitoring" },
    ],
  },
  {
    key: "trip",
    label: "Trip Management",
    icon: "Route",
    href: "/trip/trip",
    permission: "trip.view",
    features: [
      { key: "planning", label: "Trip Planning", href: "/trip/planning" },
      { key: "assign-vehicle", label: "Assign Vehicle", href: "/trip/assign-vehicle" },
      { key: "assign-driver", label: "Assign Driver", href: "/trip/assign-driver" },
      { key: "expenses", label: "Trip Expenses", href: "/trip/expenses" },
      { key: "closing", label: "Trip Closing", href: "/trip/closing" },
      { key: "profit", label: "Trip Profit", href: "/trip/profit" },
      { key: "tracking", label: "Trip Tracking", href: "/trip/tracking" },
    ],
  },
  {
    key: "fleet",
    label: "Fleet Management",
    icon: "Truck",
    href: "/fleet/dashboard",
    permission: "fleet.view",
    features: [
      { key: "dashboard", label: "Vehicle Dashboard", href: "/fleet/dashboard" },
      { key: "insurance", label: "Insurance", href: "/fleet/insurance" },
      { key: "permit", label: "Permit", href: "/fleet/permit" },
      { key: "fitness", label: "Fitness", href: "/fleet/fitness" },
      { key: "puc", label: "PUC", href: "/fleet/puc" },
      { key: "service", label: "Service", href: "/fleet/service" },
      { key: "tyres", label: "Tyres", href: "/fleet/tyres" },
      { key: "battery", label: "Battery", href: "/fleet/battery" },
      { key: "maintenance", label: "Maintenance", href: "/fleet/maintenance" },
      { key: "breakdown", label: "Breakdown", href: "/fleet/breakdown" },
      { key: "cost", label: "Vehicle Cost", href: "/fleet/cost" },
    ],
  },
  {
    key: "driver",
    label: "Driver Management",
    icon: "UserCircle",
    href: "/driver/dashboard",
    permission: "driver.view",
    features: [
      { key: "dashboard", label: "Driver Dashboard", href: "/driver/dashboard" },
      { key: "attendance", label: "Attendance", href: "/driver/attendance" },
      { key: "settlement", label: "Settlement", href: "/driver/settlement" },
      { key: "advance", label: "Advance", href: "/driver/advance" },
      { key: "incentives", label: "Incentives", href: "/driver/incentives" },
      { key: "documents", label: "Documents", href: "/driver/documents" },
      { key: "license", label: "License", href: "/driver/license" },
    ],
  },
  {
    key: "fuel",
    label: "Fuel Management",
    icon: "Fuel",
    href: "/fuel/fuel-entry",
    permission: "fuel.view",
    features: [
      { key: "entry", label: "Fuel Entry", href: "/fuel/fuel-entry" },
      { key: "mileage", label: "Mileage", href: "/fuel/mileage" },
      { key: "average", label: "Average", href: "/fuel/average" },
      { key: "cost", label: "Fuel Cost", href: "/fuel/cost" },
      { key: "reports", label: "Fuel Reports", href: "/fuel/reports" },
    ],
  },
  {
    key: "expense",
    label: "Expense Management",
    icon: "Receipt",
    href: "/expense/expense",
    permission: "expense.view",
  },
  {
    key: "billing",
    label: "Billing",
    icon: "FileSpreadsheet",
    href: "/billing/invoice",
    permission: "billing.view",
    features: [
      { key: "invoice", label: "Invoice", href: "/billing/invoice" },
      { key: "rcm", label: "RCM", href: "/billing/rcm" },
      { key: "fc", label: "FC", href: "/billing/fc" },
      { key: "debit-note", label: "Debit Note", href: "/billing/debit-note" },
      { key: "credit-note", label: "Credit Note", href: "/billing/credit-note" },
      { key: "customer", label: "Customer Billing", href: "/billing/customer" },
      { key: "vendor", label: "Vendor Billing", href: "/billing/vendor" },
    ],
  },
  {
    key: "payments",
    label: "Payments",
    icon: "CreditCard",
    href: "/payments",
    permission: "payments.view",
    features: [
      { key: "receipts", label: "Receipts", href: "/payments/receipts" },
      { key: "payments", label: "Payments", href: "/payments/payments" },
      { key: "reconciliation", label: "Reconciliation", href: "/payments/reconciliation" },
    ],
  },
  {
    key: "accounting",
    label: "Accounting ERP",
    icon: "Calculator",
    href: "/accounting/ledger",
    permission: "accounting.view",
    features: [
      { key: "ledger", label: "Ledger", href: "/accounting/ledger" },
      { key: "journal", label: "Journal", href: "/accounting/journal" },
      { key: "cash-book", label: "Cash Book", href: "/accounting/cash-book" },
      { key: "bank-book", label: "Bank Book", href: "/accounting/bank-book" },
      { key: "trial-balance", label: "Trial Balance", href: "/accounting/trial-balance" },
      { key: "profit-loss", label: "Profit & Loss", href: "/accounting/profit-loss" },
      { key: "balance-sheet", label: "Balance Sheet", href: "/accounting/balance-sheet" },
    ],
  },
  {
    key: "gst",
    label: "GST",
    icon: "Percent",
    href: "/gst",
    permission: "gst.view",
    features: [
      { key: "gstr1", label: "GSTR-1", href: "/gst/gstr1" },
      { key: "gstr3b", label: "GSTR-3B", href: "/gst/gstr3b" },
      { key: "returns", label: "GST Returns", href: "/gst/returns" },
    ],
  },
  {
    key: "tds",
    label: "TDS",
    icon: "Landmark",
    href: "/tds",
    permission: "tds.view",
  },
  {
    key: "outstanding",
    label: "Outstanding",
    icon: "AlertCircle",
    href: "/outstanding",
    permission: "outstanding.view",
    features: [
      { key: "receivable", label: "Receivables", href: "/outstanding/receivable" },
      { key: "payable", label: "Payables", href: "/outstanding/payable" },
      { key: "aging", label: "Aging Report", href: "/outstanding/aging" },
    ],
  },
  {
    key: "provision",
    label: "Provision",
    icon: "PiggyBank",
    href: "/provision",
    permission: "provision.view",
  },
  {
    key: "hr",
    label: "HR & Payroll",
    icon: "Briefcase",
    href: "/hr/employee",
    permission: "hr.view",
    features: [
      { key: "employee", label: "Employee", href: "/hr/employee" },
      { key: "attendance", label: "Attendance", href: "/hr/attendance" },
      { key: "leave", label: "Leave", href: "/hr/leave" },
      { key: "holiday", label: "Holiday", href: "/hr/holiday" },
      { key: "salary-structure", label: "Salary Structure", href: "/hr/salary-structure" },
      { key: "payroll", label: "Payroll Processing", href: "/hr/payroll" },
      { key: "salary-payment", label: "Salary Payment", href: "/hr/salary-payment" },
      { key: "loan", label: "Loan", href: "/hr/loan" },
      { key: "advance", label: "Advance", href: "/hr/advance" },
      { key: "pf", label: "PF", href: "/hr/pf" },
      { key: "esic", label: "ESIC", href: "/hr/esic" },
      { key: "professional-tax", label: "Professional Tax", href: "/hr/professional-tax" },
      { key: "tds", label: "TDS", href: "/hr/tds" },
      { key: "payslip", label: "Payslip", href: "/hr/payslip" },
      { key: "reports", label: "Payroll Reports", href: "/hr/reports" },
      { key: "ess", label: "ESS Portal", href: "/hr/ess" },
    ],
  },
  {
    key: "inventory",
    label: "Inventory",
    icon: "Package",
    href: "/inventory/item",
    permission: "inventory.view",
  },
  {
    key: "reports",
    label: "Reports",
    icon: "BarChart3",
    href: "/reports",
    permission: "reports.view",
    features: REPORT_FEATURES,
  },
  {
    key: "notifications",
    label: "Notification Center",
    icon: "Bell",
    href: "/notifications",
    permission: "notifications.view",
  },
  {
    key: "documents",
    label: "Document Management",
    icon: "FolderOpen",
    href: "/documents",
    permission: "documents.view",
  },
  {
    key: "customer-portal",
    label: "Customer Portal",
    icon: "Globe",
    href: "/customer-portal",
    permission: "crm.view",
  },
  {
    key: "vendor-portal",
    label: "Vendor Portal",
    icon: "Store",
    href: "/vendor-portal",
    permission: "masters.view",
  },
  {
    key: "settings",
    label: "Settings",
    icon: "Settings",
    href: "/settings",
    permission: "settings.view",
    features: [
      { key: "general", label: "General", href: "/settings/general" },
      { key: "company", label: "Company", href: "/settings/company" },
      { key: "branch", label: "Branch", href: "/settings/branch" },
      { key: "users", label: "Users", href: "/settings/users" },
      { key: "roles", label: "Roles & Permissions", href: "/settings/roles" },
      { key: "workflow", label: "Workflow", href: "/settings/workflow" },
      { key: "integrations", label: "Integrations", href: "/settings/integrations" },
    ],
  },
  {
    key: "administration",
    label: "Administration",
    icon: "Shield",
    href: "/administration",
    permission: "admin.view",
    features: [
      { key: "tenants", label: "Tenants", href: "/administration/tenants" },
      { key: "audit-log", label: "Audit Log", href: "/administration/audit-log" },
      { key: "system", label: "System Settings", href: "/administration/system" },
    ],
  },
  {
    key: "subscription",
    label: "Subscription",
    icon: "Crown",
    href: "/subscription",
    permission: "subscription.view",
  },
  {
    key: "support",
    label: "Support",
    icon: "LifeBuoy",
    href: "/support",
    permission: "support.view",
  },
];

export function getModule(key: string): ModuleConfig | undefined {
  return MODULES.find((m) => m.key === key);
}

export function getModuleByHref(href: string): ModuleConfig | undefined {
  return MODULES.find((m) => href.startsWith(m.href) || m.features?.some((f) => href.startsWith(f.href)));
}

export function flattenModuleItems(): { module: ModuleConfig; item: ModuleFeature | null; href: string; label: string }[] {
  const items: { module: ModuleConfig; item: ModuleFeature | null; href: string; label: string }[] = [];

  for (const mod of MODULES) {
    if (mod.features) {
      for (const feature of mod.features) {
        items.push({ module: mod, item: feature, href: feature.href, label: feature.label });
      }
    } else if (mod.entities) {
      for (const entity of mod.entities) {
        items.push({
          module: mod,
          item: null,
          href: `/${mod.key}/${entity.key}`,
          label: entity.labelPlural,
        });
      }
    } else {
      items.push({ module: mod, item: null, href: mod.href, label: mod.label });
    }
  }

  return items;
}
