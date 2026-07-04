"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import type { AuditLogEntry } from "@/types";

interface AuditLogPanelProps {
  entries: AuditLogEntry[];
  title?: string;
}

export function AuditLogPanel({ entries, title = "Audit Log" }: AuditLogPanelProps) {
  const actionVariant = {
    create: "success" as const,
    update: "info" as const,
    delete: "destructive" as const,
    approve: "success" as const,
    reject: "destructive" as const,
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No audit entries</p>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div key={entry.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={actionVariant[entry.action]}>{entry.action}</Badge>
                    <span className="text-sm font-medium">{entry.userName}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDateTime(entry.timestamp)}
                  </span>
                </div>
                {entry.changes && Object.keys(entry.changes).length > 0 && (
                  <div className="mt-2 space-y-1">
                    {Object.entries(entry.changes).map(([field, change]) => (
                      <p key={field} className="text-xs text-muted-foreground">
                        <span className="font-medium">{field}:</span>{" "}
                        {String(change.old)} → {String(change.new)}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
