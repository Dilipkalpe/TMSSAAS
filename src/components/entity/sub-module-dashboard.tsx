"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { formatCurrency } from "@/lib/utils";
import type { EntityConfig } from "@/types";

interface SubModuleDashboardProps {
  config: EntityConfig;
}

const dashboardWidgets: Record<string, { title: string; value: string }[]> = {
  fleet: [
    { title: "Total Vehicles", value: "48" },
    { title: "On Road", value: "32" },
    { title: "In Workshop", value: "5" },
    { title: "Insurance Expiring", value: "3" },
    { title: "Permit Expiring", value: "2" },
    { title: "Fitness Due", value: "4" },
  ],
  driver: [
    { title: "Total Drivers", value: "56" },
    { title: "On Duty", value: "38" },
    { title: "Available", value: "15" },
    { title: "On Leave", value: "3" },
    { title: "License Expiring", value: "2" },
    { title: "Pending Settlement", value: "7" },
  ],
};

export function SubModuleDashboard({ config }: SubModuleDashboardProps) {
  const widgets = dashboardWidgets[config.module] ?? [
    { title: "Total Records", value: "0" },
    { title: "Active", value: "0" },
    { title: "Pending", value: "0" },
    { title: "This Month", value: "0" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={config.label}
        description={`${config.label} overview and key metrics`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {widgets.map((widget) => (
          <Card key={widget.title}>
            <CardContent className="p-4">
              <p className="text-2xl font-bold">{widget.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{widget.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Revenue (MTD)</span>
              <span className="font-medium">{formatCurrency(2450000)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Expenses (MTD)</span>
              <span className="font-medium">{formatCurrency(1500000)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Net (MTD)</span>
              <span className="font-medium text-emerald-600">{formatCurrency(950000)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            <Link
              href={`/${config.module}/${config.key}/new`}
              className="flex items-center gap-2 rounded-md border p-3 text-sm hover:bg-muted transition-colors"
            >
              <Plus className="h-4 w-4" />
              Add New
            </Link>
            <Link
              href={`/${config.module}`}
              className="flex items-center gap-2 rounded-md border p-3 text-sm hover:bg-muted transition-colors"
            >
              View All Records
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
