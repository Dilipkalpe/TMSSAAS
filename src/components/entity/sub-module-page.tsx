"use client";

import { EntityListPage } from "@/components/entity/entity-list-page";
import { SubModuleDashboard } from "@/components/entity/sub-module-dashboard";
import { EntityFormPage } from "@/components/entity/entity-form-page";
import type { EntityConfig } from "@/types";

interface SubModulePageProps {
  config: EntityConfig;
  mode?: "list" | "create" | "edit";
  entityId?: string;
  defaultValues?: Record<string, unknown>;
}

export function SubModulePage({
  config,
  mode = "list",
  entityId,
  defaultValues,
}: SubModulePageProps) {
  if (mode === "create") {
    return <EntityFormPage config={config} mode="create" />;
  }

  if (mode === "edit" && entityId) {
    return (
      <EntityFormPage
        config={config}
        mode="edit"
        entityId={entityId}
        defaultValues={defaultValues}
      />
    );
  }

  if (config.pageType === "dashboard") {
    return <SubModuleDashboard config={config} />;
  }

  if (config.pageType === "form") {
    return <EntityFormPage config={config} mode="create" />;
  }

  return (
    <EntityListPage
      config={config}
      showCreate={config.pageType !== "report"}
    />
  );
}
