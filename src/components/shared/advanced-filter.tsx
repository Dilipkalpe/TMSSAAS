"use client";

import { useState } from "react";
import { Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { FilterField } from "@/types";

interface AdvancedFilterProps {
  fields: FilterField[];
  values: Record<string, unknown>;
  onChange: (values: Record<string, unknown>) => void;
  onApply: () => void;
  onClear: () => void;
}

export function AdvancedFilter({
  fields,
  values,
  onChange,
  onApply,
  onClear,
}: AdvancedFilterProps) {
  const [open, setOpen] = useState(false);
  const activeCount = Object.values(values).filter((v) => v !== undefined && v !== "").length;

  const renderField = (field: FilterField) => {
    switch (field.type) {
      case "select":
        return (
          <Select
            value={String(values[field.key] ?? "")}
            onValueChange={(v) => onChange({ ...values, [field.key]: v })}
          >
            <SelectTrigger>
              <SelectValue placeholder={`Select ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case "date":
        return (
          <Input
            type="date"
            value={String(values[field.key] ?? "")}
            onChange={(e) => onChange({ ...values, [field.key]: e.target.value })}
          />
        );
      case "number":
        return (
          <Input
            type="number"
            value={String(values[field.key] ?? "")}
            onChange={(e) => onChange({ ...values, [field.key]: e.target.value })}
          />
        );
      default:
        return (
          <Input
            value={String(values[field.key] ?? "")}
            onChange={(e) => onChange({ ...values, [field.key]: e.target.value })}
            placeholder={`Filter by ${field.label}`}
          />
        );
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="ml-1 rounded-full bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
              {activeCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Advanced Filters</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {fields.map((field) => (
            <div key={field.key} className="space-y-2">
              <Label>{field.label}</Label>
              {renderField(field)}
            </div>
          ))}
          <div className="flex gap-2 pt-4">
            <Button
              className="flex-1"
              onClick={() => {
                onApply();
                setOpen(false);
              }}
            >
              Apply Filters
            </Button>
            <Button variant="outline" onClick={onClear}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
