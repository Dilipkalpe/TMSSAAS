import { notFound } from "next/navigation";
import { resolvePageConfig } from "@/lib/resolve-page-config";
import { EntityViewPage } from "@/components/entity/entity-view-page";

interface PageProps {
  params: Promise<{ module: string; entity: string; id: string }>;
}

export default async function EntityViewRoute({ params }: PageProps) {
  const { module, entity, id } = await params;
  const config = resolvePageConfig(module, entity);

  if (!config) notFound();

  return <EntityViewPage config={config} entityId={id} />;
}
