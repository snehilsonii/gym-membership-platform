import React from "react";
import Link from "next/link";
import "./auth.css";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-container">
      {/* Left side: Premium branding column */}
      <div className="auth-sidebar">
        <Link href="/" className="auth-logo">
          AB FITNESS <span className="auth-logo-dot"></span>
        </Link>
        
        <div className="auth-quote-box">
          <p className="auth-quote">
            &ldquo;Your body can stand almost anything. It&apos;s your mind that you have to convince.&rdquo;
          </p>
          <p className="auth-author">— AB Fitness Philosophy</p>
        </div>

        <div className="auth-stats">
          <div>
            <div className="auth-stat-val">25+</div>
            <div className="auth-stat-lbl">Locations</div>
          </div>
          <div>
            <div className="auth-stat-val">50k+</div>
            <div className="auth-stat-lbl">Active Members</div>
          </div>
          <div>
            <div className="auth-stat-val">100%</div>
            <div className="auth-stat-lbl">Certified Coaches</div>
          </div>
        </div>
      </div>

      {/* Right side: Login or Register panel */}
      <div className="auth-form-side">
        <div className="auth-form-card">
          {children}
        </div>
      </div>
    </div>
  );
}
