import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const settingsLinks = [
  { title: "General Settings", href: "/settings/general", description: "Application preferences and defaults" },
  { title: "Company", href: "/settings/company", description: "Manage company profile and details" },
  { title: "Branch", href: "/settings/branch", description: "Configure branch locations" },
  { title: "Users", href: "/settings/users", description: "User management and access" },
  { title: "Roles & Permissions", href: "/settings/roles", description: "RBAC configuration" },
  { title: "Workflow", href: "/settings/workflow", description: "Approval workflow setup" },
  { title: "Integrations", href: "/settings/integrations", description: "Third-party integrations" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="Settings" description="Configure your ERP application" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {settingsLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-base">{link.title}</CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
