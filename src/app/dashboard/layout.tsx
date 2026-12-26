import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import DashboardSidebar from "@/components/DashboardSidebar";
import "./dashboard.css";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    redirect("/login");
  }

  const userName = session.user.name || "Member";
  const userRole = (session.user as any).role || "MEMBER";

  return (
    <div className="dashboard-wrapper">
      <DashboardSidebar userName={userName} userRole={userRole} />
      <main className="dashboard-main">
        {children}
      </main>
    </div>
  );
}
