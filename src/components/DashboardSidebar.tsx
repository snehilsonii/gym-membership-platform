'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Dumbbell,
  LayoutDashboard,
  CreditCard,
  Target,
  BookOpen,
  TrendingUp,
  LogOut,
  MapPin,
  Lightbulb,
} from "lucide-react";

interface DashboardSidebarProps {
  userName: string;
  userRole: string;
}

const navLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/membership", label: "My Membership", icon: CreditCard },
  { href: "/dashboard/goals", label: "Fitness Goals", icon: Target },
  { href: "/dashboard/log", label: "Workout Logger", icon: BookOpen },
  { href: "/dashboard/progress", label: "Progress Charts", icon: TrendingUp },
];

const exploreLinks = [
  { href: "/workouts", label: "Workout Plans", icon: Dumbbell },
  { href: "/locations", label: "Find a Gym", icon: MapPin },
  { href: "/tips", label: "Fitness Tips", icon: Lightbulb },
];

export default function DashboardSidebar({ userName, userRole }: DashboardSidebarProps) {
  const pathname = usePathname();

  const initials = userName
    ? userName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "AB";

  return (
    <aside className="sidebar">
      <Link href="/" className="sidebar-logo">
        <Dumbbell style={{ color: "var(--primary)" }} size={22} />
        AB FITNESS
      </Link>

      <nav className="sidebar-nav">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`sidebar-link ${isActive ? "active" : ""}`}
            >
              <Icon size={18} className="sidebar-link-icon" />
              {link.label}
            </Link>
          );
        })}

        <div className="sidebar-separator" />

        <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", padding: "0 1rem 0.5rem" }}>
          Explore
        </p>
        {exploreLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="sidebar-link"
            >
              <Icon size={18} className="sidebar-link-icon" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{initials}</div>
          <div>
            <div className="sidebar-user-name">{userName || "Member"}</div>
            <div className="sidebar-user-role">{userRole || "MEMBER"}</div>
          </div>
        </div>
        <button
          className="sidebar-signout-btn"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
