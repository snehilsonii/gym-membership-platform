'use client';

import React, { useState, useEffect } from "react";
import { TrendingUp, Plus, X } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

interface ProgressEntry {
  id: string;
  weight: number;
  bodyFat?: number;
  chest?: number;
  waist?: number;
  date: string;
  notes?: string;
}

export default function ProgressPage() {
  const [entries, setEntries] = useState<ProgressEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ weight: "", bodyFat: "", chest: "", waist: "", biceps: "", thighs: "", notes: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { fetchEntries(); }, []);

  const fetchEntries = async () => {
    const res = await fetch("/api/progress");
    const data = await res.json();
    setEntries(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.weight) { setError("Weight is required."); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error || "Failed"); return; }
      setShowForm(false);
      setForm({ weight: "", bodyFat: "", chest: "", waist: "", biceps: "", thighs: "", notes: "" });
      fetchEntries();
    } finally { setSaving(false); }
  };

  const chartData = entries.map(e => ({
    date: new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    Weight: e.weight,
    "Body Fat %": e.bodyFat ?? undefined,
    Chest: e.chest ?? undefined,
    Waist: e.waist ?? undefined,
  }));

  const customTooltipStyle = {
    backgroundColor: "#18181b",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "0.875rem",
  };

  return (
    <>
      <header className="dashboard-header">
        <h1 className="dashboard-page-title">Progress Tracker</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Log Entry
        </button>
      </header>

      <div className="dashboard-content">
        {/* Add Entry Modal */}
        {showForm && (
          <div className="mock-overlay" onClick={() => setShowForm(false)}>
            <div className="mock-modal glass-card" onClick={e => e.stopPropagation()} style={{ maxWidth: "520px" }}>
              <button className="mock-close-btn" onClick={() => setShowForm(false)}><X size={20} /></button>
              <h3 style={{ marginBottom: "1.5rem" }}>Log Body Metrics</h3>
              {error && <div className="error-banner" style={{ marginBottom: "1rem" }}>{error}</div>}
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[
                    { label: "Weight (kg) *", key: "weight", placeholder: "75.5" },
                    { label: "Body Fat %", key: "bodyFat", placeholder: "18.5" },
                    { label: "Chest (cm)", key: "chest", placeholder: "100" },
                    { label: "Waist (cm)", key: "waist", placeholder: "82" },
                    { label: "Biceps (cm)", key: "biceps", placeholder: "36" },
                    { label: "Thighs (cm)", key: "thighs", placeholder: "58" },
                  ].map(field => (
                    <div className="form-group" key={field.key}>
                      <label className="form-label">{field.label}</label>
                      <input className="form-input" type="number" step="0.1" placeholder={field.placeholder}
                        value={(form as any)[field.key]} onChange={e => setForm({ ...form, [field.key]: e.target.value })} />
                    </div>
                  ))}
                </div>
                <div className="form-group">
                  <label className="form-label">Notes</label>
                  <input className="form-input" placeholder="e.g. After 8 weeks of cutting..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
                </div>
                <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>{saving ? "Saving..." : "Save Entry"}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>Loading data...</div>
        ) : entries.length === 0 ? (
          <div className="empty-state">
            <TrendingUp size={48} className="empty-icon" />
            <h3>No Progress Entries</h3>
            <p>Start logging your body metrics to see how you're transforming over time.</p>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Log First Entry</button>
          </div>
        ) : (
          <>
            {/* Weight Chart */}
            <div className="glass-card" style={{ marginBottom: "2rem" }}>
              <h2 style={{ marginBottom: "1.5rem", fontSize: "1.15rem" }}>Weight Over Time (kg)</h2>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" tick={{ fill: "#71717a", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#71717a", fontSize: 12 }} />
                  <Tooltip contentStyle={customTooltipStyle} />
                  <Line type="monotone" dataKey="Weight" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: "#8b5cf6", r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Body Composition Chart */}
            {entries.some(e => e.bodyFat) && (
              <div className="glass-card" style={{ marginBottom: "2rem" }}>
                <h2 style={{ marginBottom: "1.5rem", fontSize: "1.15rem" }}>Body Composition Trends</h2>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="date" tick={{ fill: "#71717a", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#71717a", fontSize: 12 }} />
                    <Tooltip contentStyle={customTooltipStyle} />
                    <Legend wrapperStyle={{ color: "#a1a1aa", fontSize: "0.85rem" }} />
                    <Line type="monotone" dataKey="Body Fat %" stroke="#d946ef" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="Chest" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="Waist" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Entries log */}
            <h2 className="recent-section-title">Entry Log</h2>
            <div className="activity-list">
              {[...entries].reverse().slice(0, 10).map(entry => (
                <div key={entry.id} className="activity-item">
                  <div className="activity-icon">
                    <TrendingUp size={16} style={{ color: "var(--primary)" }} />
                  </div>
                  <div className="activity-details">
                    <div className="activity-name">{entry.weight}kg body weight</div>
                    <div className="activity-meta">
                      {entry.bodyFat && `Body Fat: ${entry.bodyFat}%`}
                      {entry.chest && ` · Chest: ${entry.chest}cm`}
                      {entry.waist && ` · Waist: ${entry.waist}cm`}
                      {entry.notes && ` · ${entry.notes}`}
                    </div>
                  </div>
                  <div className="activity-date">
                    {new Date(entry.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
