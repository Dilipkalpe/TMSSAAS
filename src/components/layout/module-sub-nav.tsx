"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { getModule } from "@/config/modules";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface ModuleSubNavProps {
  moduleKey: string;
}

export function ModuleSubNav({ moduleKey }: ModuleSubNavProps) {
  const pathname = usePathname();
  const mod = getModule(moduleKey);

  if (!mod?.features && !mod?.entities) return null;

  const items = mod.features
    ? mod.features.map((f) => ({ label: f.label, href: f.href }))
    : mod.entities!.map((e) => ({ label: e.labelPlural, href: `/${moduleKey}/${e.key}` }));

  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-1 pb-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
