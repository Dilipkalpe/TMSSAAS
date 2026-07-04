import { getEntity } from "@/config/entities";
import { getModule } from "@/config/modules";
import type { EntityConfig, FilterField, ModuleFeature, Permission } from "@/types";

const DASHBOARD_SLUGS = new Set(["dashboard"]);

const REPORT_SLUGS = new Set([
  "trial-balance",
  "profit-loss",
  "balance-sheet",
  "aging",
  "gstr1",
  "gstr3b",
  "returns",
  "reports",
  "average",
  "cost",
  "reconciliation",
  "ess",
]);

function detectPageType(moduleKey: string, slug: string): EntityConfig["pageType"] {
  if (DASHBOARD_SLUGS.has(slug)) return "dashboard";
  if (moduleKey === "reports" || REPORT_SLUGS.has(slug)) return "report";
  if (["generate", "manual", "print", "pod", "delivery"].includes(slug)) return "form";
  return "list";
}

function defaultPermissions(permission: Permission): EntityConfig["permissions"] {
  return {
    view: permission,
    create: permission,
    edit: permission,
    delete: permission,
  };
}

function defaultFilters(): FilterField[] {
  return [
    {
      key: "status",
      label: "Status",
      type: "select",
      options: [
        { label: "Active", value: "active" },
        { label: "Pending", value: "pending" },
        { label: "Completed", value: "completed" },
      ],
    },
    { key: "dateFrom", label: "From Date", type: "date" },
    { key: "dateTo", label: "To Date", type: "date" },
  ];
}

function createConfigFromFeature(
  moduleKey: string,
  feature: ModuleFeature,
  permission: Permission
): EntityConfig {
  const slug = feature.href.split("/").pop() ?? feature.key;
  const pageType = detectPageType(moduleKey, slug);

  return {
    key: slug,
    label: feature.label,
    labelPlural: feature.label,
    module: moduleKey,
    pageType,
    columns: [
      { key: "code", label: "Reference No.", sortable: true },
      { key: "name", label: "Description", sortable: true },
      { key: "date", label: "Date", sortable: true, type: "date" },
      { key: "amount", label: "Amount", type: "currency", sortable: true },
      { key: "status", label: "Status", sortable: true, type: "status" },
    ],
    formFields: [
      { name: "code", label: "Reference No.", type: "text", required: true },
      { name: "name", label: "Description", type: "text", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "amount", label: "Amount", type: "number" },
      {
        name: "status",
        label: "Status",
        type: "select",
        required: true,
        options: [
          { label: "Active", value: "active" },
          { label: "Pending", value: "pending" },
          { label: "Completed", value: "completed" },
        ],
      },
      { name: "remarks", label: "Remarks", type: "textarea", colSpan: 2 },
    ],
    filterFields: defaultFilters(),
    permissions: defaultPermissions(permission),
  };
}

/** Resolve module root (e.g. /tds, /provision) when no sub-route exists. */
export function resolveModuleRootConfig(moduleKey: string): EntityConfig | undefined {
  const mod = getModule(moduleKey);
  if (!mod?.permission) return undefined;

  return createConfigFromFeature(
    moduleKey,
    { key: moduleKey, label: mod.label, href: mod.href },
    mod.permission
  );
}

/** Resolve entity or feature slug to a full page config (never a popup placeholder). */
export function resolvePageConfig(moduleKey: string, slug: string): EntityConfig | undefined {
  const entity = getEntity(moduleKey, slug);
  if (entity) return entity;

  const mod = getModule(moduleKey);
  if (!mod) return undefined;

  const feature = mod.features?.find(
    (f) => f.key === slug || f.href === `/${moduleKey}/${slug}`
  );
  if (!feature) return undefined;

  const hrefSlug = feature.href.split("/").pop();
  if (hrefSlug && hrefSlug !== slug) {
    const entityFromHref = getEntity(moduleKey, hrefSlug);
    if (entityFromHref) {
      return { ...entityFromHref, key: slug, label: feature.label, labelPlural: feature.label };
    }
  }

  if (!mod.permission) return undefined;

  return createConfigFromFeature(moduleKey, feature, mod.permission);
}
