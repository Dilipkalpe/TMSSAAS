"use client";

import { Download, FileSpreadsheet, FileText, Printer, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface ListToolbarProps {
  selectedCount?: number;
  onImport?: () => void;
  onExportExcel?: () => void;
  onExportPdf?: () => void;
  onPrint?: () => void;
  onBulkDelete?: () => void;
}

export function ListToolbar({
  selectedCount = 0,
  onImport,
  onExportExcel,
  onExportPdf,
  onPrint,
  onBulkDelete,
}: ListToolbarProps) {
  const handleAction = (action: string, callback?: () => void) => {
    if (callback) {
      callback();
    } else {
      toast.info(`${action} will be connected to backend API`);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {selectedCount > 0 && (
        <>
          <span className="text-sm text-muted-foreground">{selectedCount} selected</span>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleAction("Bulk Delete", onBulkDelete)}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete
          </Button>
        </>
      )}

      <Button variant="outline" size="sm" onClick={() => handleAction("Import", onImport)}>
        <Upload className="h-4 w-4 mr-1" />
        Import Excel
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => handleAction("Export Excel", onExportExcel)}>
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Export Excel
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAction("Export PDF", onExportPdf)}>
            <FileText className="mr-2 h-4 w-4" />
            Export PDF
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAction("Print", onPrint)}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
