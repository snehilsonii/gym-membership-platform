import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import PricingCards from "@/components/PricingCards";
import Footer from "@/components/Footer";
import db from "@/lib/db";
import "./landing.css";
import Link from "next/link";
import { MapPin, ChevronRight, Star } from "lucide-react";

export default async function HomePage() {
  // Fetch active pricing plans from the database (Server Component)
  const plans = await db.plan.findMany({
    where: { active: true },
    orderBy: { price: "asc" },
  });

  // Fetch preview of gym locations
  const locations = await db.gymLocation.findMany({
    where: { active: true },
    take: 6,
    orderBy: { rating: "desc" },
  });

  const testimonials = [
    {
      text: "AB Fitness transformed my lifestyle completely. The All-India card means I can work out even when traveling for business. World-class coaches and equipment!",
      name: "Priya Sharma",
      role: "Gold Member, Mumbai",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya"
    },
    {
      text: "Platinum membership was worth every rupee. My personal trainer crafted a custom plan that helped me lose 15kg in 5 months. Exceptional.",
      name: "Rahul Mehta",
      role: "Platinum Member, Bengaluru",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
    },
    {
      text: "The digital gym card and workout logger on the app are amazing. I love tracking all my reps and seeing my progress charts grow week over week.",
      name: "Ananya Krishnan",
      role: "Gold Member, Chennai",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="main-content">
        {/* Hero Section */}
        <HeroSection />

        {/* Features Grid */}
        <FeaturesGrid />

        {/* Pricing Section */}
        <section className="pricing-section" id="pricing-section">
          <div className="container">
            <div className="section-header">
              <h2>CHOOSE YOUR <span className="text-gradient">PLAN</span></h2>
              <p>Flexible monthly memberships with no hidden fees. Pick the tier that matches your fitness ambitions.</p>
            </div>
            <PricingCards plans={plans} />
          </div>
        </section>

        {/* Locations Preview Section */}
        <section className="locations-preview-section">
          <div className="container">
            <div className="section-header">
              <h2>OUR LOCATIONS <span className="text-gradient">ACROSS INDIA</span></h2>
              <p>Premium fitness experiences in 25+ Indian cities. Find an AB Fitness branch near you.</p>
            </div>

            <div className="loc-card-grid">
              {locations.map((loc) => {
                const amenities: string[] = JSON.parse(loc.amenities);
                return (
                  <div key={loc.id} className="glass-card glass-card-hover loc-card">
                    {loc.imageUrl && (
                      <div className="loc-img-wrapper">
                        <img src={loc.imageUrl} alt={loc.name} className="loc-img" />
                        <div className="loc-rating">
                          <Star size={12} className="rating-star" fill="currentColor" />
                          {loc.rating.toFixed(1)}
                        </div>
                      </div>
                    )}
                    <div className="loc-content">
                      <h3 className="loc-title">{loc.name}</h3>
                      <p className="loc-address">
                        <MapPin size={14} style={{ display: "inline", marginRight: "4px", color: "var(--primary)" }} />
                        {loc.city}, {loc.state}
                      </p>
                      <div className="loc-amenities-tags">
                        {amenities.slice(0, 3).map((am, i) => (
                          <span key={i} className="loc-amenity-tag">{am}</span>
                        ))}
                        {amenities.length > 3 && (
                          <span className="loc-amenity-tag">+{amenities.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <Link href="/locations" className="btn btn-secondary btn-lg">
                View All Locations <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="container">
            <div className="section-header">
              <h2>WHAT OUR <span className="text-gradient">MEMBERS SAY</span></h2>
            </div>
            <div className="grid grid-3">
              {testimonials.map((test, idx) => (
                <div key={idx} className="glass-card test-card" style={{ position: "relative" }}>
                  <span className="quote-decor">&ldquo;</span>
                  <p className="test-text">{test.text}</p>
                  <div className="test-author-info">
                    <img src={test.avatar} alt={test.name} className="test-avatar" />
                    <div style={{ textAlign: "left" }}>
                      <div className="test-author-name">{test.name}</div>
                      <div className="test-author-role">{test.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
