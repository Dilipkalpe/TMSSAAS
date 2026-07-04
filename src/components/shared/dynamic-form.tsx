"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FormFieldDef } from "@/types";
import { cn } from "@/lib/utils";

interface DynamicFormProps {
  fields: FormFieldDef[];
  defaultValues?: Record<string, unknown>;
  onSubmit: (data: Record<string, unknown>) => void;
  isLoading?: boolean;
  submitLabel?: string;
  cancelHref?: string;
}

export function DynamicForm({
  fields,
  defaultValues = {},
  onSubmit,
  isLoading,
  submitLabel = "Save",
  cancelHref,
}: DynamicFormProps) {
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues,
  });

  const renderField = (field: FormFieldDef) => {
    switch (field.type) {
      case "textarea":
        return (
          <Textarea
            {...register(field.name, { required: field.required })}
            placeholder={field.placeholder}
            className="min-h-[100px]"
          />
        );
      case "select":
        return (
          <Select
            defaultValue={String(defaultValues[field.name] ?? "")}
            onValueChange={(v) => setValue(field.name, v)}
          >
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder ?? `Select ${field.label}`} />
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
      case "checkbox":
      case "switch":
        return (
          <Switch
            checked={!!watch(field.name)}
            onCheckedChange={(v) => setValue(field.name, v)}
          />
        );
      default:
        return (
          <Input
            type={field.type}
            {...register(field.name, { required: field.required })}
            placeholder={field.placeholder}
          />
        );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col min-h-[calc(100vh-12rem)]">
      <div className="flex-1 space-y-6">
        <section className="rounded-lg border bg-card">
          <div className="border-b px-6 py-4">
            <h2 className="text-sm font-semibold">General Information</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Fill in the required fields below
            </p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-5">
              {fields.map((field) => (
                <div
                  key={field.name}
                  className={cn(
                    "space-y-2",
                    field.colSpan === 2 && "md:col-span-2 xl:col-span-3"
                  )}
                >
                  <Label htmlFor={field.name} className="text-sm font-medium">
                    {field.label}
                    {field.required && <span className="text-destructive ml-1">*</span>}
                  </Label>
                  {renderField(field)}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 z-10 mt-6 -mx-4 md:-mx-6 px-4 md:px-6 py-4 bg-background border-t">
        <div className="flex items-center justify-between max-w-full">
          {cancelHref ? (
            <Button type="button" variant="ghost" asChild>
              <Link href={cancelHref}>
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to List
              </Link>
            </Button>
          ) : (
            <Button type="button" variant="ghost" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
          )}
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => window.history.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : submitLabel}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
