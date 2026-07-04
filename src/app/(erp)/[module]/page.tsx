import { notFound, redirect } from "next/navigation";
import { getModule } from "@/config/modules";
import { resolveModuleRootConfig } from "@/lib/resolve-page-config";
import { SubModulePage } from "@/components/entity/sub-module-page";

interface PageProps {
  params: Promise<{ module: string }>;
}

export default async function ModuleRootRoute({ params }: PageProps) {
  const { module } = await params;
  const mod = getModule(module);

  if (!mod) notFound();

  if (mod.entities && mod.entities.length > 0) {
    redirect(`/${module}/${mod.entities[0].key}`);
  }

  if (mod.features && mod.features.length > 0) {
    redirect(mod.features[0].href);
  }

  const config = resolveModuleRootConfig(module);
  if (!config) notFound();

  return <SubModulePage config={config} />;
}
