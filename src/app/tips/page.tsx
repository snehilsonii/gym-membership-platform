'use client';

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown } from "lucide-react";
import "../landing.css";

const tips = [
  {
    category: "🏋️ Form & Safety",
    items: [
      { q: "How important is proper form?", a: "Proper form is the most critical element in preventing injury. Always start with lower weights and learn the movement pattern before adding load. Poor form can cause both acute (immediate) and chronic injuries over time." },
      { q: "Should I warm up before every session?", a: "Absolutely. A 10–15 minute warm-up that includes light cardio and dynamic stretching prepares your joints and muscles for the demands of training. Cold muscles are far more prone to strains and tears." },
      { q: "How do I know if I'm overtraining?", a: "Signs include persistent fatigue, decreased performance, frequent illness, sleep disturbances, and mood swings. Most beginners need 2–3 rest days per week. More advanced athletes may need less, but rest is always essential." },
      { q: "Is it safe to train through soreness (DOMS)?", a: "Mild DOMS (Delayed Onset Muscle Soreness) is normal. Light training or active recovery can help. However, sharp or joint pain means you should stop and rest. Never push through pain that feels wrong." },
    ]
  },
  {
    category: "🥗 Nutrition & Diet",
    items: [
      { q: "How much protein do I need per day?", a: "For muscle building and maintenance, aim for 1.6–2.2 grams of protein per kg of bodyweight per day. Good sources include eggs, chicken, paneer, lentils, tofu, and protein supplements if needed." },
      { q: "What should I eat before a workout?", a: "Aim for a balanced pre-workout meal 1.5–2 hours before training: complex carbs (oats, rice) for energy + moderate protein (eggs, curd). Avoid heavy fats right before a workout as they slow digestion." },
      { q: "What should I eat after a workout?", a: "Post-workout nutrition is critical. Consume 20–40g of protein and some fast-digesting carbs within 30–60 minutes after training to kickstart muscle protein synthesis and replenish glycogen stores." },
      { q: "Is creatine safe?", a: "Yes, creatine monohydrate is one of the most well-researched supplements in sports science. It safely supports strength, power, and muscle gains. Take 3–5g daily, consistently. Stay hydrated." },
    ]
  },
  {
    category: "💤 Recovery & Sleep",
    items: [
      { q: "How many hours of sleep do I need for muscle growth?", a: "Most adults need 7–9 hours of quality sleep. During deep sleep, your body releases growth hormone essential for muscle repair. Poor sleep significantly impairs recovery, strength, and fat loss." },
      { q: "Are rest days important for gains?", a: "Yes — muscles don't grow during a workout, they grow during the recovery period that follows. Training is the stimulus, rest + nutrition is where the magic happens. Skipping rest days can plateau or reverse progress." },
      { q: "What is active recovery?", a: "Active recovery involves light, low-intensity activity on rest days — like a 20-minute walk, light yoga, or swimming. It increases blood flow to sore muscles without adding additional stress load." },
    ]
  },
  {
    category: "📈 Progress & Motivation",
    items: [
      { q: "How long until I see real results?", a: "With consistent training and proper nutrition, you'll notice strength improvements within 3–4 weeks, and visible body composition changes within 8–12 weeks. Be patient — the body transforms slowly but the changes are lasting." },
      { q: "Why am I not losing weight despite exercising?", a: "Most commonly it's due to a caloric surplus. Exercise burns calories but cannot overcome poor diet. Track your food intake (even roughly), ensure protein is high, and reduce processed foods and sugar." },
      { q: "How do I break through a plateau?", a: "Plateaus are normal. Try progressive overload (increasing reps, weight, or sets), changing your exercise selection, adjusting your nutrition, or taking a deload week. Consistency and variety are your best weapons." },
    ]
  }
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid var(--border-color)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", background: "none", border: "none", textAlign: "left",
          padding: "1.25rem 0", cursor: "pointer", color: "#fff",
          display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem",
          fontFamily: "var(--font-heading)", fontSize: "1rem", fontWeight: 600, lineHeight: 1.4
        }}
      >
        {q}
        <ChevronDown size={18} style={{ flexShrink: 0, color: "var(--primary)", transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.25s ease" }} />
      </button>
      {open && (
        <div style={{ paddingBottom: "1.25rem", color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.95rem" }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function TipsPage() {
  return (
    <>
      <Navbar />
      <main className="main-content" style={{ paddingTop: "80px" }}>
        <div style={{ padding: "3rem 0 5rem" }}>
          <div className="container">
            <div className="section-header">
              <h1>FITNESS <span className="text-gradient">TIPS & FAQ</span></h1>
              <p>Evidence-based training tips, nutrition guides, and frequently asked questions from our certified coaches.</p>
            </div>

            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
              {tips.map((section, i) => (
                <div key={i} className="glass-card" style={{ marginBottom: "1.5rem" }}>
                  <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid var(--border-color)" }}>
                    {section.category}
                  </h2>
                  {section.items.map((item, j) => (
                    <AccordionItem key={j} q={item.q} a={item.a} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
