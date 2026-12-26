'use client';

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Dumbbell, Menu, X, User, LogOut } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href="/" className="nav-logo">
          <Dumbbell className="logo-icon" />
          <span>AB FITNESS</span>
        </Link>

        {/* Mobile menu toggle */}
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation links */}
        <div className={`nav-menu ${isOpen ? "active" : ""}`}>
          <Link href="/locations" className="nav-link" onClick={() => setIsOpen(false)}>
            Locations
          </Link>
          <Link href="/workouts" className="nav-link" onClick={() => setIsOpen(false)}>
            Workout Splits
          </Link>
          <Link href="/tips" className="nav-link" onClick={() => setIsOpen(false)}>
            Fitness Tips
          </Link>
          
          <div className="nav-actions">
            {session ? (
              <>
                <Link href="/dashboard" className="btn btn-secondary nav-btn" onClick={() => setIsOpen(false)}>
                  <User size={16} />
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    signOut({ callbackUrl: "/" });
                    setIsOpen(false);
                  }}
                  className="btn btn-outline nav-btn sign-out-btn"
                  style={{ gap: '0.35rem' }}
                >
                  <LogOut size={16} />
                  Exit
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="nav-link login-link" onClick={() => setIsOpen(false)}>
                  Sign In
                </Link>
                <Link href="/register" className="btn btn-primary nav-btn" onClick={() => setIsOpen(false)}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
