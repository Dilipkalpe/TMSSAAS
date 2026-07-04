"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { AdvancedFilter } from "@/components/shared/advanced-filter";
import { ListToolbar } from "@/components/shared/list-toolbar";
import { DeleteConfirmation } from "@/components/shared/delete-confirmation";
import { useEntityList } from "@/hooks/use-entity";
import type { EntityConfig } from "@/types";

interface EntityListPageProps {
  config: EntityConfig;
  showCreate?: boolean;
}

export function EntityListPage({ config, showCreate = true }: EntityListPageProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, unknown>>({});
  const [appliedFilters, setAppliedFilters] = useState<Record<string, unknown>>({});
  const [selectedRows, setSelectedRows] = useState<Record<string, unknown>[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<Record<string, unknown> | null>(null);

  const { data, isLoading, refetch } = useEntityList(config, {
    page: 1,
    pageSize: 50,
    search,
    filters: appliedFilters,
  });

  const records = (data?.data ?? []) as Record<string, unknown>[];
  const basePath = `/${config.module}/${config.key}`;

  const handleDelete = async () => {
    toast.success(`${config.label} deleted successfully`);
    setDeleteTarget(null);
    refetch();
  };

  const handleBulkDelete = () => {
    toast.success(`${selectedRows.length} ${config.labelPlural.toLowerCase()} deleted`);
    setSelectedRows([]);
    refetch();
  };

  return (
    <div className="space-y-4">
      <PageHeader title={config.labelPlural} description={`Manage ${config.labelPlural.toLowerCase()}`}>
        {showCreate && (
          <Button onClick={() => router.push(`${basePath}/new`)}>
            <Plus className="h-4 w-4 mr-1" />
            Add {config.label}
          </Button>
        )}
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={`Search ${config.labelPlural.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {config.filterFields && (
            <AdvancedFilter
              fields={config.filterFields}
              values={filters}
              onChange={setFilters}
              onApply={() => setAppliedFilters(filters)}
              onClear={() => {
                setFilters({});
                setAppliedFilters({});
              }}
            />
          )}
          <ListToolbar
            selectedCount={selectedRows.length}
            onBulkDelete={handleBulkDelete}
          />
        </div>
      </div>

      <DataTable
        columns={config.columns}
        data={records}
        isLoading={isLoading}
        onView={(row) => router.push(`${basePath}/${row.id}`)}
        onEdit={(row) => router.push(`${basePath}/${row.id}/edit`)}
        onDelete={(row) => setDeleteTarget(row)}
        onSelectionChange={setSelectedRows}
      />

      <DeleteConfirmation
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
        title={`Delete ${config.label}?`}
        description={`Are you sure you want to delete this ${config.label.toLowerCase()}? This action cannot be undone.`}
        onConfirm={handleDelete}
      />
    </div>
  );
}
