import { ErpLayout } from "@/components/layout/erp-layout";

export default function ErpRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ErpLayout>{children}</ErpLayout>;
}
