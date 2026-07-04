"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { cn, formatDateTime } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationPanel({ open, onClose }: NotificationPanelProps) {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppStore();

  if (!open) return null;

  const typeVariant = {
    info: "info" as const,
    success: "success" as const,
    warning: "warning" as const,
    error: "destructive" as const,
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/20 lg:hidden" onClick={onClose} />
      <aside
        className={cn(
          "fixed right-0 top-14 z-50 flex h-[calc(100vh-3.5rem)] w-80 flex-col border-l bg-background shadow-lg transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold">Notifications</h2>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={markAllNotificationsRead}>
              Mark all read
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {notifications.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No notifications</p>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={cn(
                    "rounded-lg p-3 transition-colors cursor-pointer hover:bg-muted/50",
                    !notification.read && "bg-muted/30"
                  )}
                  onClick={() => markNotificationRead(notification.id)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-tight">{notification.title}</p>
                    {!notification.read && (
                      <span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant={typeVariant[notification.type]} className="text-xs">
                      {notification.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDateTime(notification.createdAt)}
                    </span>
                  </div>
                  {notification.link && (
                    <Link
                      href={notification.link}
                      className="text-xs text-primary hover:underline mt-1 inline-block"
                      onClick={onClose}
                    >
                      View details
                    </Link>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        <Separator />
        <div className="p-4">
          <Button variant="outline" className="w-full" asChild>
            <Link href="/notifications" onClick={onClose}>
              View All Notifications
            </Link>
          </Button>
        </div>
      </aside>
    </>
  );
}
