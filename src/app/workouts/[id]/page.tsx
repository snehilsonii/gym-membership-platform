import db from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import Link from "next/link";
import "../../landing.css";
import { Clock, Flame, ChevronRight, CheckCircle, Lightbulb, Timer, ArrowLeft } from "lucide-react";

export default async function WorkoutDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const workout = await db.workoutPlan.findUnique({
    where: { id },
    include: {
      exercises: {
        orderBy: { order: "asc" },
        include: { exercise: true },
      },
    },
  });

  if (!workout) notFound();

  const tips: string[] = workout.exercises.flatMap(we => {
    try { return JSON.parse(we.exercise.tips); } catch { return []; }
  }).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="main-content" style={{ paddingTop: "80px" }}>
        <div style={{ padding: "3rem 0 5rem" }}>
          <div className="container">
            {/* Back link */}
            <Link href="/workouts" className="btn btn-secondary btn-sm" style={{ marginBottom: "2rem" }}>
              <ArrowLeft size={16} /> Back to Workouts
            </Link>

            {/* Header */}
            <div className="glass-card" style={{ marginBottom: "2rem", background: "linear-gradient(135deg, rgba(var(--primary-rgb), 0.08) 0%, transparent 100%)", borderColor: "rgba(var(--primary-rgb), 0.2)" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{workout.category} · {workout.difficulty}</span>
              <h1 style={{ fontSize: "2.5rem", marginTop: "0.5rem", marginBottom: "1rem" }}>{workout.name}</h1>
              <p style={{ color: "var(--text-secondary)", maxWidth: "700px", lineHeight: 1.6, marginBottom: "1.5rem" }}>{workout.description}</p>
              <div style={{ display: "flex", gap: "2rem" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)" }}>
                  <Clock size={16} style={{ color: "var(--primary)" }} /> {workout.duration} minutes
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)" }}>
                  <Flame size={16} style={{ color: "var(--warning)" }} /> ~{workout.calories} kcal
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)" }}>
                  <ChevronRight size={16} style={{ color: "var(--success)" }} /> {workout.exercises.length} exercises
                </span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem", alignItems: "start" }}>
              {/* Exercise List */}
              <div>
                <h2 style={{ marginBottom: "1.5rem", fontSize: "1.35rem" }}>Exercise Order</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {workout.exercises.map((we, idx) => {
                    let exTips: string[] = [];
                    try { exTips = JSON.parse(we.exercise.tips); } catch {}
                    return (
                      <div key={we.id} className="glass-card glass-card-hover">
                        <div style={{ display: "flex", gap: "1.25rem" }}>
                          <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "var(--gradient-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", flexShrink: 0 }}>
                            {idx + 1}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                              <div>
                                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.2rem" }}>{we.exercise.name}</h3>
                                <span style={{ fontSize: "0.78rem", color: "var(--primary)", fontWeight: 600 }}>
                                  {we.exercise.muscleGroup} · {we.exercise.equipment}
                                </span>
                              </div>
                              <div style={{ display: "flex", gap: "0.75rem", flexShrink: 0 }}>
                                <div style={{ textAlign: "center" }}>
                                  <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#fff", fontFamily: "var(--font-heading)" }}>{we.sets}</div>
                                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Sets</div>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                  <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#fff", fontFamily: "var(--font-heading)" }}>{we.reps}</div>
                                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Reps</div>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: "0.2rem", fontSize: "1.1rem", fontWeight: 700, color: "#fff" }}>
                                    <Timer size={14} style={{ color: "var(--warning)" }} />{we.restSeconds}s
                                  </div>
                                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Rest</div>
                                </div>
                              </div>
                            </div>
                            <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "0.75rem" }}>
                              {we.exercise.instructions}
                            </p>
                            {exTips.length > 0 && (
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                {exTips.map((tip, i) => (
                                  <span key={i} style={{ fontSize: "0.78rem", color: "var(--text-secondary)", background: "rgba(255,255,255,0.04)", padding: "0.2rem 0.6rem", borderRadius: "9999px" }}>
                                    💡 {tip}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tips Sidebar */}
              <div style={{ position: "sticky", top: "90px" }}>
                <div className="glass-card" style={{ marginBottom: "1.5rem" }}>
                  <h3 style={{ marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Lightbulb size={18} style={{ color: "var(--warning)" }} /> Pro Tips
                  </h3>
                  {tips.length > 0 ? (
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {tips.map((tip, i) => (
                        <li key={i} style={{ display: "flex", gap: "0.75rem", fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                          <CheckCircle size={14} style={{ color: "var(--success)", flexShrink: 0, marginTop: "2px" }} />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  ) : <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Stay focused and train safely.</p>}
                </div>
                <Link href="/dashboard/log" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }}>
                  Log This Workout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
