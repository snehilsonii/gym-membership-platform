import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import {
  CreditCard,
  Target,
  BookOpen,
  TrendingUp,
  Dumbbell,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;

  const [membership, goals, recentLogs] = await Promise.all([
    db.membership.findFirst({
      where: { userId, status: "ACTIVE" },
      include: { plan: true },
      orderBy: { createdAt: "desc" },
    }),
    db.fitnessGoal.count({ where: { userId, status: "ACTIVE" } }),
    db.workoutLog.findMany({
      where: { userId },
      take: 5,
      orderBy: { date: "desc" },
      include: { exercise: true },
    }),
  ]);

  const totalLogs = await db.workoutLog.count({ where: { userId } });

  const quickActions = [
    { href: "/dashboard/log", label: "Log Workout", icon: BookOpen },
    { href: "/dashboard/goals", label: "Set Goal", icon: Target },
    { href: "/dashboard/progress", label: "View Progress", icon: TrendingUp },
    { href: "/workouts", label: "Browse Splits", icon: Dumbbell },
  ];

  return (
    <>
      <header className="dashboard-header">
        <h1 className="dashboard-page-title">Dashboard</h1>
        <span className="badge badge-active">Member Portal</span>
      </header>

      <div className="dashboard-content">
        {/* Welcome Banner */}
        <div className="glass-card" style={{ marginBottom: "2.5rem", background: "linear-gradient(135deg, rgba(var(--primary-rgb), 0.1) 0%, rgba(var(--accent-rgb), 0.05) 100%)", borderColor: "rgba(var(--primary-rgb), 0.2)" }}>
          <h2 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
            Welcome back, <span className="text-gradient">{session?.user?.name?.split(" ")[0] || "Athlete"}</span> 💪
          </h2>
          <p className="text-muted">
            {membership
              ? `Your ${membership.plan.tier} membership is active until ${new Date(membership.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.`
              : "You don't have an active membership. Browse our plans to get started!"}
          </p>
          {!membership && (
            <Link href="/#pricing-section" className="btn btn-primary" style={{ marginTop: "1.25rem" }}>
              View Plans <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-grid">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href} className="quick-action-btn">
                <Icon size={24} />
                {action.label}
              </Link>
            );
          })}
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="glass-card stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(var(--primary-rgb), 0.1)" }}>
              <CreditCard size={20} style={{ color: "var(--primary)" }} />
            </div>
            <div className="stat-card-label">Membership</div>
            <div className="stat-card-value">
              {membership ? membership.plan.tier : "None"}
            </div>
            <div className="stat-card-sub">
              {membership ? <span className="badge badge-active">Active</span> : <span className="badge badge-expired">Inactive</span>}
            </div>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(16, 185, 129, 0.1)" }}>
              <Target size={20} style={{ color: "var(--success)" }} />
            </div>
            <div className="stat-card-label">Active Goals</div>
            <div className="stat-card-value">{goals}</div>
            <div className="stat-card-sub">in progress</div>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(var(--accent-rgb), 0.1)" }}>
              <BookOpen size={20} style={{ color: "var(--accent)" }} />
            </div>
            <div className="stat-card-label">Total Workouts</div>
            <div className="stat-card-value">{totalLogs}</div>
            <div className="stat-card-sub">sessions logged</div>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-card-icon" style={{ background: "rgba(245, 158, 11, 0.1)" }}>
              <TrendingUp size={20} style={{ color: "var(--warning)" }} />
            </div>
            <div className="stat-card-label">Progress Entries</div>
            <div className="stat-card-value">
              {await db.progressEntry.count({ where: { userId } })}
            </div>
            <div className="stat-card-sub">body metrics recorded</div>
          </div>
        </div>

        {/* Recent Workout Activity */}
        <h2 className="recent-section-title">Recent Workouts</h2>
        {recentLogs.length === 0 ? (
          <div className="empty-state">
            <Dumbbell size={48} className="empty-icon" />
            <h3>No workouts logged yet</h3>
            <p>Start tracking your sessions to see your history here.</p>
            <Link href="/dashboard/log" className="btn btn-primary">
              Log First Workout
            </Link>
          </div>
        ) : (
          <div className="activity-list">
            {recentLogs.map((log) => (
              <div key={log.id} className="activity-item">
                <div className="activity-icon">
                  <Dumbbell size={18} style={{ color: "var(--primary)" }} />
                </div>
                <div className="activity-details">
                  <div className="activity-name">{log.exercise.name}</div>
                  <div className="activity-meta">
                    {log.sets} sets × {log.reps} reps
                    {log.weight > 0 ? ` @ ${log.weight}kg` : ""}
                    {log.notes ? ` · ${log.notes}` : ""}
                  </div>
                </div>
                <div className="activity-date">
                  {new Date(log.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </div>
              </div>
            ))}
            <div style={{ textAlign: "right" }}>
              <Link href="/dashboard/log" className="btn btn-secondary btn-sm" style={{ marginTop: "0.75rem" }}>
                View All <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
