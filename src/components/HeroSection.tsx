'use client';

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Dumbbell } from "lucide-react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="hero-section">
      {/* Decorative Glow Circles - Defer coordinate rendering to post-mount */}
      {mounted && (
        <div className="hero-glow-particles">
          <div className="glow-circle glow-1" />
          <div className="glow-circle glow-2" />
          <div className="glow-circle glow-3" />
        </div>
      )}

      <div className="container hero-container">
        <div className="hero-badge">
          <Dumbbell size={14} className="hero-badge-icon" />
          <span>India's Premium Gym Franchise</span>
        </div>

        <h1 className="hero-title">
          TRANSFORM YOUR BODY <br />
          <span className="text-gradient">ELEVATE YOUR MIND</span>
        </h1>

        <p className="hero-tagline">
          Access 25+ state-of-the-art franchise locations across India with a single card.
          Log workouts, set fitness goals, and access customized coaching plans anywhere.
        </p>

        <div className="hero-actions">
          <Link href="/register" className="btn btn-primary btn-lg">
            Join AB Fitness
            <ChevronRight size={18} />
          </Link>
          <a href="#pricing-section" className="btn btn-secondary btn-lg">
            View Plans
          </a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-card glass-card">
            <h3 className="stat-num">25+</h3>
            <p className="stat-label">Indian Cities</p>
          </div>
          <div className="hero-stat-card glass-card">
            <h3 className="stat-num">50k+</h3>
            <p className="stat-label">Active Members</p>
          </div>
          <div className="hero-stat-card glass-card">
            <h3 className="stat-num">4.8★</h3>
            <p className="stat-label">Franchise Rating</p>
          </div>
        </div>
      </div>
    </header>
  );
}
