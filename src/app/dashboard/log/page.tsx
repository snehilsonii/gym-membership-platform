'use client';

import React, { useState, useEffect } from "react";
import { BookOpen, Plus, Search } from "lucide-react";

interface Exercise { id: string; name: string; muscleGroup: string; }
interface Log { id: string; exercise: { name: string }; sets: number; reps: number; weight: number; notes?: string; date: string; }

export default function WorkoutLogPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [logs, setLogs] = useState<Log[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ exerciseId: "", sets: "3", reps: "10", weight: "0", notes: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/workout-log").then(r => r.json()),
      fetch("/api/exercises-list").then(r => r.json()),
    ]).then(([logData, exData]) => {
      setLogs(Array.isArray(logData) ? logData : []);
      setExercises(Array.isArray(exData) ? exData : []);
    }).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!form.exerciseId) { setError("Please select an exercise."); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/workout-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed"); return; }
      setSuccess("Workout logged successfully!");
      setForm({ exerciseId: "", sets: "3", reps: "10", weight: "0", notes: "" });
      setLogs(prev => [data, ...prev]);
      setTimeout(() => setSuccess(""), 3000);
    } finally { setSaving(false); }
  };

  const filtered = exercises.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.muscleGroup.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = filtered.reduce((acc, ex) => {
    if (!acc[ex.muscleGroup]) acc[ex.muscleGroup] = [];
    acc[ex.muscleGroup].push(ex);
    return acc;
  }, {} as Record<string, Exercise[]>);

  return (
    <>
      <header className="dashboard-header">
        <h1 className="dashboard-page-title">Workout Logger</h1>
      </header>
      <div className="dashboard-content">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          {/* Log Form */}
          <div>
            <h2 className="recent-section-title">Log a Set</h2>
            {error && <div className="error-banner" style={{ marginBottom: "1rem" }}>{error}</div>}
            {success && <div className="error-banner" style={{ marginBottom: "1rem", backgroundColor: "var(--success-bg)", borderColor: "var(--success-border)", color: "var(--success)" }}>{success}</div>}
            <div className="glass-card">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Search Exercise</label>
                  <div style={{ position: "relative" }}>
                    <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input className="form-input" placeholder="e.g. Bench Press, Squat..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: "36px" }} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Select Exercise</label>
                  <select className="form-select" value={form.exerciseId} onChange={e => setForm({...form, exerciseId: e.target.value})} required>
                    <option value="">-- Select Exercise --</option>
                    {Object.entries(grouped).map(([group, exList]) => (
                      <optgroup key={group} label={group}>
                        {exList.map(ex => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
                  <div className="form-group">
                    <label className="form-label">Sets</label>
                    <input className="form-input" type="number" min="1" value={form.sets} onChange={e => setForm({...form, sets: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reps</label>
                    <input className="form-input" type="number" min="1" value={form.reps} onChange={e => setForm({...form, reps: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Weight (kg)</label>
                    <input className="form-input" type="number" min="0" step="0.5" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Notes (optional)</label>
                  <input className="form-input" placeholder="e.g. felt strong today" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={saving}>
                  {saving ? "Logging..." : <><Plus size={16} /> Log Workout</>}
                </button>
              </form>
            </div>
          </div>

          {/* Logs History */}
          <div>
            <h2 className="recent-section-title">Workout History</h2>
            {loading ? (
              <div className="empty-state"><p>Loading logs...</p></div>
            ) : logs.length === 0 ? (
              <div className="empty-state">
                <BookOpen size={40} className="empty-icon" />
                <h3>No logs yet</h3>
                <p>Log your first workout session on the left.</p>
              </div>
            ) : (
              <div className="activity-list" style={{ maxHeight: "600px", overflowY: "auto" }}>
                {logs.map(log => (
                  <div key={log.id} className="activity-item">
                    <div className="activity-icon">
                      <BookOpen size={16} style={{ color: "var(--primary)" }} />
                    </div>
                    <div className="activity-details">
                      <div className="activity-name">{log.exercise.name}</div>
                      <div className="activity-meta">
                        {log.sets}×{log.reps} reps {log.weight > 0 ? `@ ${log.weight}kg` : "(bodyweight)"}
                        {log.notes ? ` · ${log.notes}` : ""}
                      </div>
                    </div>
                    <div className="activity-date">
                      {new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
