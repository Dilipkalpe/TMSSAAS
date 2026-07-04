"use client";

import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import type { ApprovalStep } from "@/types";
import { cn } from "@/lib/utils";

interface ApprovalWorkflowProps {
  steps: ApprovalStep[];
  title?: string;
}

export function ApprovalWorkflow({ steps, title = "Approval Workflow" }: ApprovalWorkflowProps) {
  const statusIcon = {
    pending: Clock,
    approved: CheckCircle2,
    rejected: XCircle,
  };

  const statusColor = {
    pending: "text-amber-500",
    approved: "text-emerald-500",
    rejected: "text-destructive",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = statusIcon[step.status];
            return (
              <div key={step.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <Icon className={cn("h-6 w-6", statusColor[step.status])} />
                  {index < steps.length - 1 && <div className="w-px flex-1 bg-border mt-1 min-h-[24px]" />}
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Step {step.step}</span>
                    <Badge
                      variant={
                        step.status === "approved"
                          ? "success"
                          : step.status === "rejected"
                          ? "destructive"
                          : "warning"
                      }
                    >
                      {step.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.approverRole}</p>
                  {step.approverName && (
                    <p className="text-sm">{step.approverName}</p>
                  )}
                  {step.comments && (
                    <p className="text-sm text-muted-foreground mt-1 italic">{step.comments}</p>
                  )}
                  {step.actedAt && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDateTime(step.actedAt)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
