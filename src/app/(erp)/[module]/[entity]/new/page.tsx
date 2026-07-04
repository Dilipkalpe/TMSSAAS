import { notFound } from "next/navigation";
import { resolvePageConfig } from "@/lib/resolve-page-config";
import { SubModulePage } from "@/components/entity/sub-module-page";

interface PageProps {
  params: Promise<{ module: string; entity: string }>;
}

export default async function EntityCreateRoute({ params }: PageProps) {
  const { module, entity } = await params;
  const config = resolvePageConfig(module, entity);

  if (!config) notFound();

  return <SubModulePage config={config} mode="create" />;
}
