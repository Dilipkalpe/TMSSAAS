import type {
  ActivityItem,
  ApprovalStep,
  Attachment,
  AuditLogEntry,
  Comment,
  EntityConfig,
  PaginatedResponse,
  PaginationParams,
} from "@/types";
import {
  CITIES,
  CUSTOMERS,
  DRIVERS,
  MATERIALS,
  PREFIX_MAP,
  ROUTES,
  STATUSES,
  VEHICLES,
  VENDORS,
} from "./constants";

const recordCache = new Map<string, Record<string, unknown>[]>();

function cacheKey(module: string, key: string) {
  return `${module}:${key}`;
}

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function pick<T>(arr: T[], index: number): T {
  return arr[index % arr.length];
}

function generateCode(config: EntityConfig, index: number): string {
  const prefix = PREFIX_MAP[config.key] ?? config.key.slice(0, 3).toUpperCase();
  return `${prefix}-2024-${String(index + 1).padStart(3, "0")}`;
}

function valueForColumn(
  colKey: string,
  config: EntityConfig,
  index: number
): unknown {
  const key = colKey.toLowerCase();

  if (key.includes("number") && key !== "vehicleumber") {
    if (key === "vehiclenumber" || key === "vehicle") return pick(VEHICLES, index);
    if (key === "bookingnumber") return generateCode({ ...config, key: "booking" }, index);
    if (key === "lrnumber") return generateCode({ ...config, key: "lr" }, index);
    if (key === "tripnumber") return generateCode({ ...config, key: "trip" }, index);
    return generateCode(config, index);
  }

  if (key === "customer") return pick(CUSTOMERS, index);
  if (key === "vendor") return pick(VENDORS, index);
  if (key === "route") return pick(ROUTES, index);
  if (key === "vehicle" || key === "vehiclenumber") return pick(VEHICLES, index);
  if (key === "driver") return pick(DRIVERS, index);
  if (key === "material") return pick(MATERIALS, index);
  if (key === "city") return pick(CITIES, index);
  if (key === "state") return pick(["Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "Delhi"], index);
  if (key === "gstin") return `27AABCT${1000 + index}F1Z5`;
  if (key === "pan") return `AABCT${1000 + index}F`;
  if (key === "phone") return `+91 98${String(10000000 + index).slice(0, 8)}`;
  if (key === "email") return `contact${index + 1}@company.com`;
  if (key === "amount" || key === "creditlimit" || key === "rate") return 25000 + index * 15000;
  if (key === "quantity" || key === "capacity") return 10 + (index % 20);
  if (key === "status") return pick([...STATUSES], index);
  if (key.includes("date") || key === "createdat") return daysAgo(index * 2);
  if (key === "code") return generateCode(config, index);
  if (key === "name") {
    if (config.module === "masters" && config.key === "customer") return pick(CUSTOMERS, index);
    if (config.module === "masters" && config.key === "vendor") return pick(VENDORS, index);
    if (config.module === "masters" && config.key === "driver") return pick(DRIVERS, index);
    return `${config.label} Record ${index + 1}`;
  }
  if (key === "owner") return pick(DRIVERS, index);
  if (key === "vehicletype") return pick(["Truck", "Trailer", "Container"], index);
  if (key === "description" || key === "remarks")
    return `Sample ${config.label.toLowerCase()} record for demonstration`;

  return `${colKey}-${index + 1}`;
}

function generateRecord(config: EntityConfig, index: number): Record<string, unknown> {
  const id = `${config.module}-${config.key}-${index + 1}`;
  const record: Record<string, unknown> = {
    id,
    tenantId: "tenant-1",
    companyId: "comp-1",
    branchId: "branch-1",
    createdAt: daysAgo(index * 2),
    updatedAt: daysAgo(index),
    createdBy: "user-1",
    updatedBy: "user-1",
  };

  for (const col of config.columns) {
    record[col.key] = valueForColumn(col.key, config, index);
  }

  for (const field of config.formFields) {
    if (record[field.name] === undefined) {
      record[field.name] = valueForColumn(field.name, config, index);
    }
  }

  return record;
}

export function getOrGenerateRecords(config: EntityConfig, count = 15): Record<string, unknown>[] {
  const key = cacheKey(config.module, config.key);
  if (!recordCache.has(key)) {
    recordCache.set(
      key,
      Array.from({ length: count }, (_, i) => generateRecord(config, i))
    );
  }
  return recordCache.get(key)!;
}

function matchesSearch(record: Record<string, unknown>, search: string): boolean {
  const q = search.toLowerCase();
  return Object.values(record).some((v) => String(v ?? "").toLowerCase().includes(q));
}

function matchesFilters(record: Record<string, unknown>, filters: Record<string, unknown>): boolean {
  return Object.entries(filters).every(([key, value]) => {
    if (value === undefined || value === "") return true;
    return String(record[key] ?? "").toLowerCase() === String(value).toLowerCase();
  });
}

export function getMockList(
  config: EntityConfig,
  params: PaginationParams
): PaginatedResponse<Record<string, unknown>> {
  let records = [...getOrGenerateRecords(config)];

  if (params.search) {
    records = records.filter((r) => matchesSearch(r, params.search!));
  }

  if (params.filters) {
    records = records.filter((r) => matchesFilters(r, params.filters!));
  }

  if (params.sortBy) {
    const sortKey = params.sortBy;
    const order = params.sortOrder === "desc" ? -1 : 1;
    records.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === bv) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return av > bv ? order : -order;
    });
  }

  const total = records.length;
  const page = params.page || 1;
  const pageSize = params.pageSize || 10;
  const start = (page - 1) * pageSize;
  const data = records.slice(start, start + pageSize);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize) || 1,
  };
}

export function getMockDetail(
  config: EntityConfig,
  id: string
): Record<string, unknown> | null {
  const records = getOrGenerateRecords(config);
  const found = records.find((r) => r.id === id);
  if (found) return found;

  const index = parseInt(id.split("-").pop() ?? "1", 10) - 1;
  return generateRecord(config, Math.max(0, index));
}

export function getMockActivities(config: EntityConfig, entityId: string): ActivityItem[] {
  const label = config.label;
  return [
    {
      id: "act-1",
      action: "Created",
      description: `${label} record was created`,
      userId: "user-1",
      userName: "Admin User",
      timestamp: daysAgo(5),
    },
    {
      id: "act-2",
      action: "Updated",
      description: `${label} details were updated`,
      userId: "user-1",
      userName: "Admin User",
      timestamp: daysAgo(3),
    },
    {
      id: "act-3",
      action: "Submitted",
      description: `${label} submitted for approval`,
      userId: "user-1",
      userName: "Admin User",
      timestamp: daysAgo(1),
    },
    {
      id: "act-4",
      action: "Viewed",
      description: `Record ${entityId} viewed`,
      userId: "user-1",
      userName: "Admin User",
      timestamp: daysAgo(0),
    },
  ];
}

export function getMockAttachments(): Attachment[] {
  return [
    {
      id: "att-1",
      name: "Document.pdf",
      url: "#",
      type: "application/pdf",
      size: 245760,
      uploadedAt: daysAgo(2),
      uploadedBy: "Admin User",
    },
    {
      id: "att-2",
      name: "Invoice_Copy.xlsx",
      url: "#",
      type: "application/vnd.ms-excel",
      size: 89000,
      uploadedAt: daysAgo(4),
      uploadedBy: "Admin User",
    },
  ];
}

export function getMockComments(): Comment[] {
  return [
    {
      id: "cmt-1",
      content: "Please verify the amounts before approval.",
      authorId: "user-1",
      authorName: "Admin User",
      createdAt: daysAgo(2),
    },
    {
      id: "cmt-2",
      content: "Documents attached and ready for review.",
      authorId: "user-2",
      authorName: "Operations Manager",
      createdAt: daysAgo(1),
    },
  ];
}

export function getMockApprovalSteps(): ApprovalStep[] {
  return [
    {
      id: "step-1",
      step: 1,
      approverRole: "Operations Manager",
      approverName: "Operations Manager",
      status: "approved",
      comments: "Verified and approved",
      actedAt: daysAgo(2),
    },
    {
      id: "step-2",
      step: 2,
      approverRole: "Finance Head",
      approverName: "Finance Head",
      status: "pending",
    },
    {
      id: "step-3",
      step: 3,
      approverRole: "Director",
      status: "pending",
    },
  ];
}

export function getMockAuditLog(config: EntityConfig, entityId: string): AuditLogEntry[] {
  return [
    {
      id: "audit-1",
      entityType: config.key,
      entityId,
      action: "create",
      userId: "user-1",
      userName: "Admin User",
      timestamp: daysAgo(5),
    },
    {
      id: "audit-2",
      entityType: config.key,
      entityId,
      action: "update",
      changes: {
        status: { old: "draft", new: "pending" },
        amount: { old: 50000, new: 75000 },
      },
      userId: "user-1",
      userName: "Admin User",
      timestamp: daysAgo(2),
    },
    {
      id: "audit-3",
      entityType: config.key,
      entityId,
      action: "approve",
      userId: "user-2",
      userName: "Operations Manager",
      timestamp: daysAgo(1),
    },
  ];
}
