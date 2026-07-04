export interface Tenant {
  id: string;
  name: string;
  slug: string;
  plan: SubscriptionPlan;
  status: "active" | "suspended" | "trial";
  createdAt: string;
}

export interface Company {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  gstin?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  email?: string;
  logo?: string;
  isDefault?: boolean;
}

export interface Branch {
  id: string;
  companyId: string;
  name: string;
  code: string;
  address?: string;
  city?: string;
  state?: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  name: string;
  avatar?: string;
  roleId: string;
  companyIds: string[];
  branchIds: string[];
  status: "active" | "inactive";
  lastLoginAt?: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
  description?: string;
}

export type Permission =
  | "dashboard.view"
  | "crm.view"
  | "crm.create"
  | "crm.edit"
  | "crm.delete"
  | "masters.view"
  | "masters.create"
  | "masters.edit"
  | "masters.delete"
  | "booking.view"
  | "booking.create"
  | "booking.edit"
  | "booking.delete"
  | "booking.approve"
  | "lr.view"
  | "lr.create"
  | "lr.edit"
  | "lr.delete"
  | "dispatch.view"
  | "dispatch.create"
  | "dispatch.edit"
  | "trip.view"
  | "trip.create"
  | "trip.edit"
  | "trip.delete"
  | "fleet.view"
  | "fleet.create"
  | "fleet.edit"
  | "driver.view"
  | "driver.create"
  | "driver.edit"
  | "fuel.view"
  | "fuel.create"
  | "fuel.edit"
  | "expense.view"
  | "expense.create"
  | "expense.edit"
  | "billing.view"
  | "billing.create"
  | "billing.edit"
  | "payments.view"
  | "payments.create"
  | "accounting.view"
  | "accounting.create"
  | "accounting.edit"
  | "gst.view"
  | "tds.view"
  | "outstanding.view"
  | "provision.view"
  | "hr.view"
  | "hr.create"
  | "hr.edit"
  | "inventory.view"
  | "inventory.create"
  | "inventory.edit"
  | "reports.view"
  | "notifications.view"
  | "documents.view"
  | "documents.create"
  | "settings.view"
  | "settings.edit"
  | "admin.view"
  | "admin.edit"
  | "subscription.view"
  | "support.view";

export interface SubscriptionPlan {
  id: string;
  name: string;
  maxUsers: number;
  maxCompanies: number;
  maxBranches: number;
  features: string[];
}

export interface BaseEntity {
  id: string;
  tenantId: string;
  companyId: string;
  branchId: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  status: EntityStatus;
}

export type EntityStatus = "active" | "inactive" | "draft" | "pending" | "approved" | "rejected" | "cancelled";

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
  filters?: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Comment {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  action: string;
  description: string;
  userId: string;
  userName: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface AuditLogEntry {
  id: string;
  entityType: string;
  entityId: string;
  action: "create" | "update" | "delete" | "approve" | "reject";
  changes?: Record<string, { old: unknown; new: unknown }>;
  userId: string;
  userName: string;
  timestamp: string;
  ipAddress?: string;
}

export interface ApprovalStep {
  id: string;
  step: number;
  approverRole: string;
  approverName?: string;
  status: "pending" | "approved" | "rejected";
  comments?: string;
  actedAt?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface FilterField {
  key: string;
  label: string;
  type: "text" | "select" | "date" | "dateRange" | "number" | "boolean";
  options?: { label: string; value: string }[];
}

export interface ColumnDef<T = Record<string, unknown>> {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  type?: "text" | "number" | "date" | "currency" | "status" | "badge";
  width?: string;
}

export interface FormFieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "textarea" | "select" | "date" | "checkbox" | "switch";
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  colSpan?: 1 | 2;
}

export interface EntityConfig {
  key: string;
  label: string;
  labelPlural: string;
  module: string;
  icon?: string;
  pageType?: "list" | "report" | "dashboard" | "form";
  columns: ColumnDef[];
  formFields: FormFieldDef[];
  filterFields?: FilterField[];
  permissions: {
    view: Permission;
    create: Permission;
    edit: Permission;
    delete: Permission;
  };
}

export interface ModuleConfig {
  key: string;
  label: string;
  icon: string;
  href: string;
  permission?: Permission;
  children?: ModuleConfig[];
  entities?: EntityConfig[];
  features?: ModuleFeature[];
}

export interface ModuleFeature {
  key: string;
  label: string;
  href: string;
  description?: string;
}
