'use client';

import React from "react";
import { CreditCard, Award, Activity, Users, Shield, Coffee } from "lucide-react";

export default function FeaturesGrid() {
  const features = [
    {
      icon: <CreditCard className="feat-icon" />,
      title: "All-India Gym Card",
      description: "One membership unlocks access to all 25+ AB Fitness branches in Mumbai, Delhi, Bengaluru, Pune, and more."
    },
    {
      icon: <Award className="feat-icon" />,
      title: "Certified Coaches",
      description: "Get personalized guidance from international standard certified trainers and sports nutritionists."
    },
    {
      icon: <Activity className="feat-icon" />,
      title: "Progress Trackers",
      description: "Log your daily workout sets, reps, weights, and visualize your body metrics over time with interactive charts."
    },
    {
      icon: <Users className="feat-icon" />,
      title: "Dynamic Group Classes",
      description: "Join structured community classes including HIIT, Yoga, Spinning, Zumba, and MMA cage training."
    },
    {
      icon: <Shield className="feat-icon" />,
      title: "Elite Bio-Equipment",
      description: "Train on top-tier strength and biomechanically calibrated equipment like Hammer Strength and Eleiko."
    },
    {
      icon: <Coffee className="feat-icon" />,
      title: "FitCafe & Recovery",
      description: "Recharge with freshly brewed pre-workouts or protein shakes, and unwind in our steam rooms and lockers."
    }
  ];

  return (
    <section className="features-section" id="features-section">
      <div className="container">
        <div className="section-header">
          <h2>WHY CHOOSE <span className="text-gradient">AB FITNESS</span></h2>
          <p>We combine premium training spaces, smart tracking technology, and elite support to fuel your transition.</p>
        </div>

        <div className="grid grid-3">
          {features.map((feat, idx) => (
            <div key={idx} className="feat-card glass-card glass-card-hover">
              <div className="feat-icon-container">
                {feat.icon}
              </div>
              <h3 className="feat-title">{feat.title}</h3>
              <p className="feat-desc">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
