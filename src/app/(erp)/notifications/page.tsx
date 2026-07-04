import { resolveModuleRootConfig } from "@/lib/resolve-page-config";
import { SubModulePage } from "@/components/entity/sub-module-page";
import { notFound } from "next/navigation";

export default function NotificationsPage() {
  const config = resolveModuleRootConfig("notifications");
  if (!config) notFound();

  return <SubModulePage config={config} />;
}
