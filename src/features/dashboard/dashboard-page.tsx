"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  AlertCircle,
  CalendarCheck,
  Clock,
  DollarSign,
  FileText,
  Route,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import { formatCurrency } from "@/lib/utils";

interface KpiWidget {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ElementType;
  href: string;
}

const kpiWidgets: KpiWidget[] = [
  { title: "Today's Booking", value: "24", change: "+12%", changeType: "positive", icon: CalendarCheck, href: "/booking/booking" },
  { title: "Revenue", value: formatCurrency(2450000), change: "+8.2%", changeType: "positive", icon: DollarSign, href: "/billing/invoice" },
  { title: "Outstanding", value: formatCurrency(1850000), change: "-3.1%", changeType: "negative", icon: AlertCircle, href: "/outstanding" },
  { title: "Trips Running", value: "18", change: "Active", changeType: "neutral", icon: Route, href: "/trip/trip" },
  { title: "Pending LR", value: "7", change: "Needs action", changeType: "neutral", icon: FileText, href: "/lr/lr" },
  { title: "Vehicles Running", value: "32", icon: Truck, href: "/fleet/dashboard" },
  { title: "Drivers Available", value: "15", icon: Users, href: "/driver/dashboard" },
];

const revenueData = [
  { month: "Jan", revenue: 1800000, expense: 1200000, profit: 600000 },
  { month: "Feb", revenue: 2100000, expense: 1350000, profit: 750000 },
  { month: "Mar", revenue: 1950000, expense: 1280000, profit: 670000 },
  { month: "Apr", revenue: 2300000, expense: 1400000, profit: 900000 },
  { month: "May", revenue: 2450000, expense: 1500000, profit: 950000 },
  { month: "Jun", revenue: 2600000, expense: 1550000, profit: 1050000 },
];

const quickLinks = [
  { label: "New Booking", href: "/booking/booking/new" },
  { label: "Generate LR", href: "/lr/generate" },
  { label: "Trip Planning", href: "/trip/planning" },
  { label: "Fuel Entry", href: "/fuel/fuel-entry/new" },
  { label: "Create Invoice", href: "/billing/invoice/new" },
  { label: "View Reports", href: "/reports" },
];

const upcomingReminders = [
  { title: "Vehicle Insurance - MH-12-AB-1234", date: "Jul 5, 2026", type: "warning" },
  { title: "Driver License Renewal - Raj Kumar", date: "Jul 10, 2026", type: "info" },
  { title: "GST Return Filing - GSTR-3B", date: "Jul 20, 2026", type: "warning" },
  { title: "Vehicle Fitness - GJ-01-CD-5678", date: "Jul 25, 2026", type: "info" },
];

export function DashboardPage() {
  const { recentActivities, currentCompany, currentBranch } = useAppStore();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`${currentCompany?.name ?? ""} · ${currentBranch?.name ?? ""}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {kpiWidgets.map((widget, index) => (
          <motion.div
            key={widget.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link href={widget.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <widget.icon className="h-5 w-5 text-muted-foreground" />
                    {widget.change && (
                      <Badge
                        variant={
                          widget.changeType === "positive"
                            ? "success"
                            : widget.changeType === "negative"
                            ? "destructive"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {widget.change}
                      </Badge>
                    )}
                  </div>
                  <p className="text-2xl font-bold mt-2">{widget.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{widget.title}</p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>Revenue, expense and profit trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} className="text-xs" />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.1} />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} />
                <Area type="monotone" dataKey="profit" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickLinks.map((link) => (
              <Button key={link.href} variant="outline" className="w-full justify-start" asChild>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Expense Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profit Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Line type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivities.length === 0 ? (
              <div className="space-y-3">
                {[
                  { label: "Booking #BK-2024-024 created", time: "2 min ago" },
                  { label: "LR #LR-2024-156 generated", time: "15 min ago" },
                  { label: "Trip #TR-2024-089 completed", time: "1 hour ago" },
                  { label: "Invoice #INV-2024-445 created", time: "2 hours ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                    <span className="text-sm">{activity.label}</span>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            ) : (
              recentActivities.slice(0, 5).map((activity) => (
                <Link
                  key={activity.id}
                  href={activity.href}
                  className="flex items-center justify-between py-2 border-b last:border-0 hover:bg-muted/50 -mx-2 px-2 rounded"
                >
                  <span className="text-sm">{activity.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(activity.timestamp).toLocaleTimeString()}
                  </span>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Upcoming Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingReminders.map((reminder, i) => (
                <div key={i} className="flex items-start justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="text-sm font-medium">{reminder.title}</p>
                    <p className="text-xs text-muted-foreground">{reminder.date}</p>
                  </div>
                  <Badge variant={reminder.type === "warning" ? "warning" : "info"}>
                    {reminder.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
