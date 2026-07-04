"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getModule, getModuleByHref } from "@/config/modules";
import { getEntity } from "@/config/entities";

export function AppBreadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs: { label: string; href?: string }[] = [];

  const moduleKey = segments[0];
  const mod = getModule(moduleKey) ?? getModuleByHref(pathname);

  if (mod) {
    crumbs.push({ label: mod.label, href: mod.href });
  }

  if (segments.length > 1) {
    const entityKey = segments[1];
    const entity = getEntity(moduleKey, entityKey);

    if (entity) {
      crumbs.push({ label: entity.labelPlural, href: `/${moduleKey}/${entityKey}` });

      if (segments[2] === "new") {
        crumbs.push({ label: "Add New" });
      } else if (segments[2] && segments[2] !== "new") {
        if (segments[3] === "edit") {
          crumbs.push({ label: "Edit" });
        } else {
          crumbs.push({ label: "View" });
        }
      }
    } else {
      const feature = mod?.features?.find((f) => f.href === pathname || f.key === entityKey);
      if (feature) {
        crumbs.push({ label: feature.label });
      } else {
        crumbs.push({
          label: entityKey.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        });
      }
    }
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/dashboard">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {crumbs.map((crumb, index) => (
          <span key={index} className="contents">
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {crumb.href && index < crumbs.length - 1 ? (
                <BreadcrumbLink asChild>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </span>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
