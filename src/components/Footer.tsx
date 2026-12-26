'use client';

import React from "react";
import Link from "next/link";
import { Dumbbell, Instagram, Twitter, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand-col">
          <Link href="/" className="footer-logo">
            <Dumbbell className="logo-icon" />
            <span>AB FITNESS</span>
          </Link>
          <p className="footer-description">
            India's most premium fitness club network. Track progress, customize splits, and build consistency at any branch across the nation.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link-icon" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link-icon" aria-label="Twitter">
              <Twitter size={20} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link-icon" aria-label="YouTube">
              <Youtube size={20} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link-icon" aria-label="Facebook">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">Explore</h4>
          <ul className="footer-links-list">
            <li><Link href="/locations">Gym Locations</Link></li>
            <li><Link href="/workouts">Workout Splits</Link></li>
            <li><Link href="/tips">Fitness FAQ & Tips</Link></li>
            <li><Link href="/register">Join Franchise</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">Member Area</h4>
          <ul className="footer-links-list">
            <li><Link href="/dashboard">Portal Dashboard</Link></li>
            <li><Link href="/dashboard/membership">Virtual Gym Card</Link></li>
            <li><Link href="/dashboard/log">Workout Logger</Link></li>
            <li><Link href="/dashboard/progress">Metrics Tracker</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">Headquarters</h4>
          <p className="footer-address">
            AB Fitness Towers, 4th Floor,<br />
            100 Feet Road, Indiranagar,<br />
            Bengaluru, Karnataka - 560038
          </p>
          <p className="footer-contact">
            Email: info@abfitness.in<br />
            Support: 1800-419-8999
          </p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} AB Fitness Gym All-India Franchise. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
