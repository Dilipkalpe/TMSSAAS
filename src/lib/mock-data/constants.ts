export const CUSTOMERS = [
  "ABC Logistics Pvt Ltd",
  "Reliance Industries",
  "Tata Steel Ltd",
  "Mahindra Logistics",
  "Adani Ports",
  "JSW Steel",
  "UltraTech Cement",
  "Hindalco Industries",
];

export const VENDORS = [
  "Fleet Services India",
  "Highway Tyres Co",
  "National Fuel Corp",
  "Express Spare Parts",
  "Roadside Assistance Ltd",
];

export const ROUTES = [
  "Mumbai - Delhi",
  "Mumbai - Pune",
  "Chennai - Bangalore",
  "Kolkata - Patna",
  "Ahmedabad - Surat",
  "Hyderabad - Vijayawada",
  "Jaipur - Udaipur",
  "Lucknow - Kanpur",
];

export const VEHICLES = [
  "MH-12-AB-1234",
  "MH-14-CD-5678",
  "GJ-01-EF-9012",
  "KA-05-GH-3456",
  "TN-09-IJ-7890",
  "DL-01-KL-2345",
  "RJ-14-MN-6789",
  "UP-32-OP-0123",
];

export const DRIVERS = [
  "Rajesh Kumar",
  "Suresh Patel",
  "Amit Singh",
  "Vikram Sharma",
  "Ramesh Yadav",
  "Anil Gupta",
  "Deepak Verma",
  "Manoj Reddy",
];

export const CITIES = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Hyderabad",
  "Kolkata",
];

export const STATUSES = ["active", "pending", "approved", "completed", "inactive"] as const;

export const MATERIALS = ["Coal", "Iron Ore", "Cement", "Steel Coils", "Containers", "FMCG"];

export const PREFIX_MAP: Record<string, string> = {
  booking: "BK",
  lr: "LR",
  trip: "TR",
  invoice: "INV",
  customer: "CUST",
  vendor: "VEND",
  vehicle: "VEH",
  driver: "DRV",
  employee: "EMP",
  expense: "EXP",
  fuel: "FUEL",
  payroll: "PAY",
  journal: "JRN",
  ledger: "LDG",
};
