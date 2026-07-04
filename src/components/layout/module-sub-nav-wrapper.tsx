"use client";

import { useParams } from "next/navigation";
import { ModuleSubNav } from "@/components/layout/module-sub-nav";

export function ModuleSubNavWrapper() {
  const params = useParams();
  const moduleKey = params?.module as string | undefined;

  if (!moduleKey || moduleKey === "dashboard") return null;

  return <ModuleSubNav moduleKey={moduleKey} />;
}
