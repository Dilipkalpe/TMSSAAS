# TMS SaaS - Transport ERP Application

Enterprise-grade Transport ERP SaaS frontend built with Next.js 15, React 19, and TypeScript.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **TanStack Query** + **TanStack Table**
- **Zustand** (state management)
- **React Hook Form** + **Zod**
- **Recharts** (charts)
- **Framer Motion** (animations)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture

```
src/
├── app/(erp)/          # ERP routes with shared layout
├── components/
│   ├── entity/         # CRUD page components
│   ├── layout/         # Header, sidebar, breadcrumbs
│   ├── shared/         # Reusable ERP components
│   └── ui/             # shadcn/ui primitives
├── config/
│   ├── entities.ts     # Entity definitions (columns, forms, filters)
│   └── modules.ts      # Module & navigation config
├── features/           # Feature-specific pages
├── hooks/              # TanStack Query hooks
├── lib/                # API client, utilities
├── stores/             # Zustand stores
└── types/              # TypeScript interfaces
```

## SaaS Features

- Multi-tenant, multi-company, multi-branch support
- Role-based access control (RBAC)
- Company & branch switchers
- Dark/light theme
- Global search (Ctrl+K)
- Notification center
- Subscription-ready architecture

## Module Structure

Every entity module includes:
- List, Add, Edit, View pages
- Search, filter, advanced filter, sorting, pagination
- Bulk actions, import/export Excel, export PDF, print
- Activity timeline, attachments, comments
- Approval workflow, audit log

## Backend Integration

Set `NEXT_PUBLIC_API_URL` in `.env.local`:

```
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

API endpoints follow REST convention:
```
GET    /api/v1/{module}/{entity}
POST   /api/v1/{module}/{entity}
GET    /api/v1/{module}/{entity}/{id}
PUT    /api/v1/{module}/{entity}/{id}
DELETE /api/v1/{module}/{entity}/{id}
```

## Modules

Dashboard, CRM, Masters, Booking, LR Management, Dispatch, Trip Management, Fleet Management, Driver Management, Fuel Management, Expense Management, Billing, Payments, Accounting ERP, GST, TDS, Outstanding, Provision, HR & Payroll, Inventory, Reports, Notifications, Documents, Customer Portal, Vendor Portal, Settings, Administration, Subscription, Support
