import { notFound } from "next/navigation";
import { resolvePageConfig } from "@/lib/resolve-page-config";
import { SubModulePage } from "@/components/entity/sub-module-page";

interface PageProps {
  params: Promise<{ module: string; entity: string; id: string }>;
}

export default async function EntityEditRoute({ params }: PageProps) {
  const { module, entity, id } = await params;
  const config = resolvePageConfig(module, entity);

  if (!config) notFound();

  return <SubModulePage config={config} mode="edit" entityId={id} />;
}
