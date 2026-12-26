import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import "../landing.css";
import { Dumbbell, Clock, Flame, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Workout Plans | AB Fitness Gym",
  description: "Browse premium workout splits — Push/Pull/Legs, HIIT, Full Body, Core, and more. Structured training plans with exercises and instructions.",
};

const difficultyColor: Record<string, string> = {
  Beginner: "var(--success)",
  Intermediate: "var(--warning)",
  Advanced: "var(--danger)",
};

export default async function WorkoutsPage() {
  const workouts = await db.workoutPlan.findMany({
    orderBy: [{ featured: "desc" }, { name: "asc" }],
    include: { exercises: { include: { exercise: true } } },
  });

  return (
    <>
      <Navbar />
      <main className="main-content" style={{ paddingTop: "80px" }}>
        <div style={{ padding: "3rem 0 5rem" }}>
          <div className="container">
            <div className="section-header">
              <h1>WORKOUT <span className="text-gradient">SPLITS</span></h1>
              <p>Structured training programs designed by certified coaches. Pick a plan and follow the exercise order.</p>
            </div>

            <div className="grid grid-3">
              {workouts.map(wp => (
                <Link key={wp.id} href={`/workouts/${wp.id}`} style={{ textDecoration: "none" }}>
                  <div className="glass-card glass-card-hover" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    {wp.featured && (
                      <div style={{ marginBottom: "1rem" }}>
                        <span style={{ background: "var(--gradient-primary)", color: "#fff", fontSize: "0.7rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "9999px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Featured</span>
                      </div>
                    )}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--primary)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{wp.category}</span>
                        <span style={{ fontSize: "0.75rem", color: difficultyColor[wp.difficulty] || "#fff", fontWeight: 600 }}>{wp.difficulty}</span>
                      </div>
                      <h3 style={{ fontSize: "1.3rem", marginBottom: "0.75rem" }}>{wp.name}</h3>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5, marginBottom: "1.25rem" }}>{wp.description}</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-color)", paddingTop: "1rem" }}>
                      <div style={{ display: "flex", gap: "1.25rem" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                          <Clock size={14} /> {wp.duration} min
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                          <Flame size={14} /> {wp.calories} kcal
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                          <Dumbbell size={14} /> {wp.exercises.length} exercises
                        </span>
                      </div>
                      <ChevronRight size={16} style={{ color: "var(--primary)" }} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
