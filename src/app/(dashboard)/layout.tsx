import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-cream-100">
      <AdminSidebar />
      <main className="lg:ml-64 pl-16 pr-4 py-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
