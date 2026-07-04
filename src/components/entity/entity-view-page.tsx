"use client";

import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteConfirmation } from "@/components/shared/delete-confirmation";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { AttachmentsPanel } from "@/components/shared/attachments-panel";
import { CommentsPanel } from "@/components/shared/comments-panel";
import { ApprovalWorkflow } from "@/components/shared/approval-workflow";
import { AuditLogPanel } from "@/components/shared/audit-log-panel";
import { useEntityDetail } from "@/hooks/use-entity";
import {
  getMockActivities,
  getMockApprovalSteps,
  getMockAttachments,
  getMockAuditLog,
  getMockComments,
} from "@/lib/mock-data";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils";
import type { EntityConfig } from "@/types";

interface EntityViewPageProps {
  config: EntityConfig;
  entityId: string;
}

function formatFieldValue(value: unknown, type?: string) {
  if (value === null || value === undefined) return "-";
  if (type === "currency") return formatCurrency(Number(value));
  if (type === "date") return formatDate(String(value));
  return String(value);
}

export function EntityViewPage({ config, entityId }: EntityViewPageProps) {
  const router = useRouter();
  const [showDelete, setShowDelete] = useState(false);
  const { data: entity, isLoading } = useEntityDetail(config, entityId);
  const basePath = `/${config.module}/${config.key}`;

  const record = (entity ?? {}) as Record<string, unknown>;

  const handleDelete = () => {
    toast.success(`${config.label} deleted successfully`);
    router.push(basePath);
  };

  if (isLoading) {
    return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title={`${config.label} Details`}
        description={`View ${config.label.toLowerCase()} information`}
      >
        <Button variant="outline" asChild>
          <Link href={`${basePath}/${entityId}/edit`}>
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Link>
        </Button>
        <Button variant="destructive" onClick={() => setShowDelete(true)}>
          <Trash2 className="h-4 w-4 mr-1" />
          Delete
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              {String(record.name ?? record.code ?? record[`${config.key}Number`] ?? entityId)}
            </CardTitle>
            {record.status != null && record.status !== "" && (
              <Badge variant={record.status === "active" ? "success" : "secondary"}>
                {String(record.status)}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {config.formFields.map((field) => (
              <div key={field.name}>
                <p className="text-sm text-muted-foreground">{field.label}</p>
                <p className="text-sm font-medium mt-0.5">
                  {formatFieldValue(record[field.name])}
                </p>
              </div>
            ))}
            <div>
              <p className="text-sm text-muted-foreground">Created At</p>
              <p className="text-sm font-medium mt-0.5">
                {record.createdAt ? formatDateTime(String(record.createdAt)) : "-"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="activity">
        <TabsList>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
          <TabsTrigger value="approval">Approval</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>
        <TabsContent value="activity" className="mt-4">
          <ActivityTimeline activities={getMockActivities(config, entityId)} />
        </TabsContent>
        <TabsContent value="attachments" className="mt-4">
          <AttachmentsPanel attachments={getMockAttachments()} />
        </TabsContent>
        <TabsContent value="comments" className="mt-4">
          <CommentsPanel
            comments={getMockComments()}
            onAddComment={() => toast.info("Comment API pending")}
          />
        </TabsContent>
        <TabsContent value="approval" className="mt-4">
          <ApprovalWorkflow steps={getMockApprovalSteps()} />
        </TabsContent>
        <TabsContent value="audit" className="mt-4">
          <AuditLogPanel entries={getMockAuditLog(config, entityId)} />
        </TabsContent>
      </Tabs>

      <DeleteConfirmation
        open={showDelete}
        onOpenChange={setShowDelete}
        title={`Delete ${config.label}?`}
        onConfirm={handleDelete}
      />
    </div>
  );
}
