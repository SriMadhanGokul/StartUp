import { CustomerShell } from "@/components/shell/Shells";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <CustomerShell>{children}</CustomerShell>;
}
