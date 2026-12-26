'use client';

import React, { useState, useEffect } from "react";
import { Target, Plus, Trash2, CheckCircle, Edit2, X } from "lucide-react";

interface Goal {
  id: string;
  type: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  status: string;
}

const goalTypes = ["Weight", "Body Fat", "Bench Press", "Squat", "Deadlift", "Run Distance", "Workout Count", "Other"];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editGoal, setEditGoal] = useState<Goal | null>(null);
  const [form, setForm] = useState({ type: "Weight", title: "", target: "", current: "", unit: "kg", deadline: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const res = await fetch("/api/goals");
      const data = await res.json();
      setGoals(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.title || !form.target || !form.deadline) { setError("All fields are required."); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, target: Number(form.target), current: Number(form.current) || 0 }),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error || "Failed"); return; }
      setShowForm(false);
      setForm({ type: "Weight", title: "", target: "", current: "", unit: "kg", deadline: "" });
      fetchGoals();
    } finally { setSaving(false); }
  };

  const handleUpdateProgress = async (goal: Goal, newCurrent: number) => {
    const isCompleted = newCurrent >= goal.target;
    await fetch("/api/goals", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: goal.id, current: newCurrent, status: isCompleted ? "COMPLETED" : "ACTIVE" }),
    });
    fetchGoals();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this goal?")) return;
    await fetch("/api/goals", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    fetchGoals();
  };

  const getProgressPct = (goal: Goal) => Math.min(100, Math.round((goal.current / goal.target) * 100));

  return (
    <>
      <header className="dashboard-header">
        <h1 className="dashboard-page-title">Fitness Goals</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Add Goal
        </button>
      </header>

      <div className="dashboard-content">
        {/* Add Goal Form Modal */}
        {showForm && (
          <div className="mock-overlay" onClick={() => setShowForm(false)}>
            <div className="mock-modal glass-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "520px" }}>
              <button className="mock-close-btn" onClick={() => setShowForm(false)}><X size={20} /></button>
              <h3 style={{ marginBottom: "1.5rem" }}>New Fitness Goal</h3>
              {error && <div className="error-banner" style={{ marginBottom: "1rem" }}>{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Goal Type</label>
                  <select className="form-select" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                    {goalTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Goal Title</label>
                  <input className="form-input" placeholder="e.g. Lose 5kg body weight" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
                  <div className="form-group">
                    <label className="form-label">Target</label>
                    <input className="form-input" type="number" placeholder="80" value={form.target} onChange={e => setForm({...form, target: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current</label>
                    <input className="form-input" type="number" placeholder="90" value={form.current} onChange={e => setForm({...form, current: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Unit</label>
                    <select className="form-select" value={form.unit} onChange={e => setForm({...form, unit: e.target.value})}>
                      {["kg", "%", "reps", "mins", "km"].map(u => <option key={u}>{u}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Target Deadline</label>
                  <input className="form-input" type="date" value={form.deadline} onChange={e => setForm({...form, deadline: e.target.value})} required />
                </div>
                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>{saving ? "Saving..." : "Create Goal"}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>Loading goals...</div>
        ) : goals.length === 0 ? (
          <div className="empty-state">
            <Target size={48} className="empty-icon" />
            <h3>No Goals Set Yet</h3>
            <p>Define your fitness milestones and track your progress toward them.</p>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Set First Goal</button>
          </div>
        ) : (
          <div className="grid grid-2">
            {goals.map((goal) => {
              const pct = getProgressPct(goal);
              const isCompleted = goal.status === "COMPLETED";
              return (
                <div key={goal.id} className="glass-card" style={{ borderColor: isCompleted ? "var(--success-border)" : "var(--border-color)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>{goal.type}</span>
                      <h3 style={{ fontSize: "1.15rem", marginTop: "0.25rem" }}>{goal.title}</h3>
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      {isCompleted && <CheckCircle size={20} style={{ color: "var(--success)" }} />}
                      <button onClick={() => handleDelete(goal.id)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Progress Ring Visual */}
                  <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", marginBottom: "1.5rem" }}>
                    <div style={{ position: "relative", width: "80px", height: "80px", flexShrink: 0 }}>
                      <svg viewBox="0 0 36 36" style={{ transform: "rotate(-90deg)", width: "80px", height: "80px" }}>
                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
                        <circle
                          cx="18" cy="18" r="15.9" fill="none"
                          stroke={isCompleted ? "var(--success)" : "var(--primary)"}
                          strokeWidth="3"
                          strokeDasharray={`${pct} ${100 - pct}`}
                          strokeDashoffset="0"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.95rem", fontWeight: 700 }}>{pct}%</div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
                        <span style={{ color: "var(--text-secondary)" }}>Current: <strong style={{ color: "#fff" }}>{goal.current} {goal.unit}</strong></span>
                        <span style={{ color: "var(--text-secondary)" }}>Target: <strong style={{ color: "#fff" }}>{goal.target} {goal.unit}</strong></span>
                      </div>
                      <div style={{ height: "6px", borderRadius: "9999px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, borderRadius: "9999px", background: isCompleted ? "var(--success)" : "var(--gradient-primary)", transition: "width 0.5s ease" }} />
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      Deadline: {new Date(goal.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    {!isCompleted && (
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          const v = prompt(`Update current progress (${goal.unit}):`, String(goal.current));
                          if (v !== null && !isNaN(Number(v))) handleUpdateProgress(goal, Number(v));
                        }}
                      >
                        <Edit2 size={13} /> Update
                      </button>
                    )}
                    {isCompleted && <span className="badge badge-active">✓ Completed</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
