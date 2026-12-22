import { AdminAuthProvider } from "@/components/admin/AdminAuth";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin — d'Viella",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <AdminAuthProvider>
      <AdminShell>{children}</AdminShell>
    </AdminAuthProvider>
  );
}
