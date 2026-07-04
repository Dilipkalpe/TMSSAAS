import type { ColumnDef, EntityConfig, FilterField, FormFieldDef, Permission } from "@/types";

function defaultColumns(): ColumnDef[] {
  return [
    { key: "code", label: "Code", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "status", label: "Status", sortable: true, type: "status" },
    { key: "createdAt", label: "Created", sortable: true, type: "date" },
  ];
}

function defaultFormFields(): FormFieldDef[] {
  return [
    { name: "code", label: "Code", type: "text", required: true },
    { name: "name", label: "Name", type: "text", required: true },
    { name: "status", label: "Status", type: "select", required: true, options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ]},
    { name: "description", label: "Description", type: "textarea", colSpan: 2 },
  ];
}

function defaultFilters(): FilterField[] {
  return [
    { key: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ]},
    { key: "createdAt", label: "Created Date", type: "dateRange" },
  ];
}

function createEntity(
  key: string,
  label: string,
  module: string,
  permissions: EntityConfig["permissions"],
  overrides?: Partial<EntityConfig>
): EntityConfig {
  return {
    key,
    label,
    labelPlural: `${label}s`,
    module,
    columns: defaultColumns(),
    formFields: defaultFormFields(),
    filterFields: defaultFilters(),
    permissions,
    ...overrides,
  };
}

const masterPermissions = {
  view: "masters.view" as Permission,
  create: "masters.create" as Permission,
  edit: "masters.edit" as Permission,
  delete: "masters.delete" as Permission,
};

export const MASTER_ENTITIES: EntityConfig[] = [
  createEntity("customer", "Customer", "masters", masterPermissions, {
    labelPlural: "Customers",
    columns: [
      { key: "code", label: "Customer Code", sortable: true },
      { key: "name", label: "Customer Name", sortable: true },
      { key: "gstin", label: "GSTIN", sortable: true },
      { key: "city", label: "City", sortable: true },
      { key: "phone", label: "Phone" },
      { key: "status", label: "Status", sortable: true, type: "status" },
    ],
    formFields: [
      { name: "code", label: "Customer Code", type: "text", required: true },
      { name: "name", label: "Customer Name", type: "text", required: true },
      { name: "gstin", label: "GSTIN", type: "text" },
      { name: "pan", label: "PAN", type: "text" },
      { name: "contactPerson", label: "Contact Person", type: "text" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Address", type: "textarea", colSpan: 2 },
      { name: "city", label: "City", type: "text" },
      { name: "state", label: "State", type: "text" },
      { name: "pincode", label: "Pincode", type: "text" },
      { name: "creditLimit", label: "Credit Limit", type: "number" },
      { name: "status", label: "Status", type: "select", required: true, options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
      ]},
    ],
  }),
  createEntity("vendor", "Vendor", "masters", masterPermissions, { labelPlural: "Vendors" }),
  createEntity("broker", "Broker", "masters", masterPermissions, { labelPlural: "Brokers" }),
  createEntity("vehicle", "Vehicle", "masters", masterPermissions, {
    labelPlural: "Vehicles",
    columns: [
      { key: "vehicleNumber", label: "Vehicle No.", sortable: true },
      { key: "vehicleType", label: "Type", sortable: true },
      { key: "capacity", label: "Capacity (MT)", type: "number" },
      { key: "owner", label: "Owner" },
      { key: "status", label: "Status", type: "status" },
    ],
    formFields: [
      { name: "vehicleNumber", label: "Vehicle Number", type: "text", required: true },
      { name: "vehicleType", label: "Vehicle Type", type: "select", options: [
        { label: "Truck", value: "truck" },
        { label: "Trailer", value: "trailer" },
        { label: "Container", value: "container" },
      ]},
      { name: "capacity", label: "Capacity (MT)", type: "number" },
      { name: "owner", label: "Owner", type: "text" },
      { name: "status", label: "Status", type: "select", required: true, options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
      ]},
    ],
  }),
  createEntity("driver", "Driver", "masters", masterPermissions, { labelPlural: "Drivers" }),
  createEntity("employee", "Employee", "masters", masterPermissions, { labelPlural: "Employees" }),
  createEntity("route", "Route", "masters", masterPermissions, { labelPlural: "Routes" }),
  createEntity("product", "Product", "masters", masterPermissions, { labelPlural: "Products" }),
  createEntity("warehouse", "Warehouse", "masters", masterPermissions, { labelPlural: "Warehouses" }),
  createEntity("branch", "Branch", "masters", masterPermissions, { labelPlural: "Branches" }),
  createEntity("department", "Department", "masters", masterPermissions, { labelPlural: "Departments" }),
  createEntity("tax", "Tax", "masters", masterPermissions, { labelPlural: "Taxes" }),
  createEntity("bank", "Bank", "masters", masterPermissions, { labelPlural: "Banks" }),
  createEntity("expense-head", "Expense Head", "masters", masterPermissions, { labelPlural: "Expense Heads" }),
  createEntity("fuel-pump", "Fuel Pump", "masters", masterPermissions, { labelPlural: "Fuel Pumps" }),
  createEntity("toll-plaza", "Toll Plaza", "masters", masterPermissions, { labelPlural: "Toll Plazas" }),
  createEntity("owner", "Owner", "masters", masterPermissions, { labelPlural: "Owners" }),
  createEntity("material", "Material", "masters", masterPermissions, { labelPlural: "Materials" }),
];

export function getMasterEntity(key: string): EntityConfig | undefined {
  return MASTER_ENTITIES.find((e) => e.key === key);
}

export function getAllEntities(): EntityConfig[] {
  return [
    ...MASTER_ENTITIES,
    ...BOOKING_ENTITIES,
    ...LR_ENTITIES,
    ...TRIP_ENTITIES,
    ...FLEET_ENTITIES,
    ...DRIVER_ENTITIES,
    ...FUEL_ENTITIES,
    ...EXPENSE_ENTITIES,
    ...BILLING_ENTITIES,
    ...ACCOUNTING_ENTITIES,
    ...HR_ENTITIES,
    ...INVENTORY_ENTITIES,
  ];
}

export function getEntity(module: string, entityKey: string): EntityConfig | undefined {
  return getAllEntities().find((e) => e.module === module && e.key === entityKey);
}

const bookingPerms = {
  view: "booking.view" as Permission,
  create: "booking.create" as Permission,
  edit: "booking.edit" as Permission,
  delete: "booking.delete" as Permission,
};

export const BOOKING_ENTITIES: EntityConfig[] = [
  createEntity("booking", "Booking", "booking", bookingPerms, {
    labelPlural: "Bookings",
    columns: [
      { key: "bookingNumber", label: "Booking No.", sortable: true },
      { key: "customer", label: "Customer", sortable: true },
      { key: "route", label: "Route" },
      { key: "bookingDate", label: "Date", sortable: true, type: "date" },
      { key: "amount", label: "Amount", type: "currency", sortable: true },
      { key: "status", label: "Status", type: "status", sortable: true },
    ],
    formFields: [
      { name: "bookingNumber", label: "Booking Number", type: "text", required: true },
      { name: "customer", label: "Customer", type: "select", required: true },
      { name: "route", label: "Route", type: "select", required: true },
      { name: "bookingDate", label: "Booking Date", type: "date", required: true },
      { name: "material", label: "Material", type: "select" },
      { name: "quantity", label: "Quantity (MT)", type: "number" },
      { name: "rate", label: "Rate", type: "number" },
      { name: "amount", label: "Amount", type: "number" },
      { name: "remarks", label: "Remarks", type: "textarea", colSpan: 2 },
    ],
  }),
];

const lrPerms = {
  view: "lr.view" as Permission,
  create: "lr.create" as Permission,
  edit: "lr.edit" as Permission,
  delete: "lr.delete" as Permission,
};

export const LR_ENTITIES: EntityConfig[] = [
  createEntity("lr", "LR", "lr", lrPerms, {
    labelPlural: "LRs",
    columns: [
      { key: "lrNumber", label: "LR No.", sortable: true },
      { key: "bookingNumber", label: "Booking No." },
      { key: "vehicle", label: "Vehicle" },
      { key: "driver", label: "Driver" },
      { key: "lrDate", label: "LR Date", type: "date", sortable: true },
      { key: "status", label: "Status", type: "status" },
    ],
  }),
];

const tripPerms = {
  view: "trip.view" as Permission,
  create: "trip.create" as Permission,
  edit: "trip.edit" as Permission,
  delete: "trip.delete" as Permission,
};

export const TRIP_ENTITIES: EntityConfig[] = [
  createEntity("trip", "Trip", "trip", tripPerms, {
    labelPlural: "Trips",
    columns: [
      { key: "tripNumber", label: "Trip No.", sortable: true },
      { key: "vehicle", label: "Vehicle" },
      { key: "driver", label: "Driver" },
      { key: "startDate", label: "Start Date", type: "date" },
      { key: "endDate", label: "End Date", type: "date" },
      { key: "status", label: "Status", type: "status" },
    ],
  }),
];

const fleetPerms = {
  view: "fleet.view" as Permission,
  create: "fleet.create" as Permission,
  edit: "fleet.edit" as Permission,
  delete: "fleet.view" as Permission,
};

export const FLEET_ENTITIES: EntityConfig[] = [
  createEntity("insurance", "Insurance", "fleet", fleetPerms, { labelPlural: "Insurance Records" }),
  createEntity("permit", "Permit", "fleet", fleetPerms, { labelPlural: "Permits" }),
  createEntity("fitness", "Fitness", "fleet", fleetPerms, { labelPlural: "Fitness Certificates" }),
  createEntity("puc", "PUC", "fleet", fleetPerms, { labelPlural: "PUC Records" }),
  createEntity("service", "Service", "fleet", fleetPerms, { labelPlural: "Service Records" }),
  createEntity("tyres", "Tyres", "fleet", fleetPerms, { labelPlural: "Tyre Records" }),
  createEntity("battery", "Battery", "fleet", fleetPerms, { labelPlural: "Battery Records" }),
  createEntity("maintenance", "Maintenance", "fleet", fleetPerms, { labelPlural: "Maintenance Records" }),
  createEntity("breakdown", "Breakdown", "fleet", fleetPerms, { labelPlural: "Breakdown Records" }),
];

const driverPerms = {
  view: "driver.view" as Permission,
  create: "driver.create" as Permission,
  edit: "driver.edit" as Permission,
  delete: "driver.view" as Permission,
};

export const DRIVER_ENTITIES: EntityConfig[] = [
  createEntity("attendance", "Attendance", "driver", driverPerms, { labelPlural: "Attendance Records" }),
  createEntity("settlement", "Settlement", "driver", driverPerms, { labelPlural: "Settlements" }),
  createEntity("advance", "Advance", "driver", driverPerms, { labelPlural: "Advances" }),
  createEntity("incentives", "Incentive", "driver", driverPerms, { labelPlural: "Incentives" }),
  createEntity("license", "License", "driver", driverPerms, { labelPlural: "Licenses" }),
];

const fuelPerms = {
  view: "fuel.view" as Permission,
  create: "fuel.create" as Permission,
  edit: "fuel.edit" as Permission,
  delete: "fuel.view" as Permission,
};

export const FUEL_ENTITIES: EntityConfig[] = [
  createEntity("fuel-entry", "Fuel Entry", "fuel", fuelPerms, { labelPlural: "Fuel Entries" }),
  createEntity("mileage", "Mileage", "fuel", fuelPerms, { labelPlural: "Mileage Records" }),
];

const expensePerms = {
  view: "expense.view" as Permission,
  create: "expense.create" as Permission,
  edit: "expense.edit" as Permission,
  delete: "expense.view" as Permission,
};

export const EXPENSE_ENTITIES: EntityConfig[] = [
  createEntity("expense", "Expense", "expense", expensePerms, { labelPlural: "Expenses" }),
];

const billingPerms = {
  view: "billing.view" as Permission,
  create: "billing.create" as Permission,
  edit: "billing.edit" as Permission,
  delete: "billing.view" as Permission,
};

export const BILLING_ENTITIES: EntityConfig[] = [
  createEntity("invoice", "Invoice", "billing", billingPerms, { labelPlural: "Invoices" }),
  createEntity("rcm", "RCM", "billing", billingPerms, { labelPlural: "RCM Invoices" }),
  createEntity("fc", "FC", "billing", billingPerms, { labelPlural: "FC Invoices" }),
  createEntity("debit-note", "Debit Note", "billing", billingPerms, { labelPlural: "Debit Notes" }),
  createEntity("credit-note", "Credit Note", "billing", billingPerms, { labelPlural: "Credit Notes" }),
];

const accountingPerms = {
  view: "accounting.view" as Permission,
  create: "accounting.create" as Permission,
  edit: "accounting.edit" as Permission,
  delete: "accounting.view" as Permission,
};

export const ACCOUNTING_ENTITIES: EntityConfig[] = [
  createEntity("ledger", "Ledger", "accounting", accountingPerms, { labelPlural: "Ledgers" }),
  createEntity("journal", "Journal", "accounting", accountingPerms, { labelPlural: "Journal Entries" }),
  createEntity("cash-book", "Cash Book", "accounting", accountingPerms, { labelPlural: "Cash Book Entries" }),
  createEntity("bank-book", "Bank Book", "accounting", accountingPerms, { labelPlural: "Bank Book Entries" }),
];

const hrPerms = {
  view: "hr.view" as Permission,
  create: "hr.create" as Permission,
  edit: "hr.edit" as Permission,
  delete: "hr.view" as Permission,
};

export const HR_ENTITIES: EntityConfig[] = [
  createEntity("employee", "Employee", "hr", hrPerms, { labelPlural: "Employees" }),
  createEntity("attendance", "Attendance", "hr", hrPerms, { labelPlural: "Attendance" }),
  createEntity("leave", "Leave", "hr", hrPerms, { labelPlural: "Leave Requests" }),
  createEntity("holiday", "Holiday", "hr", hrPerms, { labelPlural: "Holidays" }),
  createEntity("salary-structure", "Salary Structure", "hr", hrPerms, { labelPlural: "Salary Structures" }),
  createEntity("payroll", "Payroll", "hr", hrPerms, { labelPlural: "Payroll Records" }),
  createEntity("loan", "Loan", "hr", hrPerms, { labelPlural: "Loans" }),
  createEntity("payslip", "Payslip", "hr", hrPerms, { labelPlural: "Payslips" }),
];

const inventoryPerms = {
  view: "inventory.view" as Permission,
  create: "inventory.create" as Permission,
  edit: "inventory.edit" as Permission,
  delete: "inventory.view" as Permission,
};

export const INVENTORY_ENTITIES: EntityConfig[] = [
  createEntity("item", "Item", "inventory", inventoryPerms, { labelPlural: "Items" }),
  createEntity("stock", "Stock", "inventory", inventoryPerms, { labelPlural: "Stock Records" }),
  createEntity("purchase", "Purchase", "inventory", inventoryPerms, { labelPlural: "Purchases" }),
  createEntity("issue", "Issue", "inventory", inventoryPerms, { labelPlural: "Issues" }),
];
