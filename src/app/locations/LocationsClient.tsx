'use client';

import React, { useState, useMemo } from "react";
import { MapPin, Phone, Mail, Clock, Star, Search } from "lucide-react";

interface Location {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone?: string | null;
  email?: string | null;
  amenities: string;
  timings: string;
  rating: number;
  imageUrl?: string | null;
}

export default function LocationsClient({ locations }: { locations: Location[] }) {
  const [query, setQuery] = useState("");

  const cities = useMemo(() => [...new Set(locations.map(l => l.city))].sort(), [locations]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return locations;
    return locations.filter(l =>
      l.city.toLowerCase().includes(q) ||
      l.state.toLowerCase().includes(q) ||
      l.name.toLowerCase().includes(q) ||
      l.address.toLowerCase().includes(q)
    );
  }, [locations, query]);

  return (
    <div style={{ padding: "3rem 0 5rem" }}>
      <div className="container">
        <div className="section-header">
          <h1>OUR GYM <span className="text-gradient">LOCATIONS</span></h1>
          <p>Premium fitness spaces across India's major cities. Use your All-India card at any branch.</p>
        </div>

        {/* Search */}
        <div style={{ maxWidth: "500px", margin: "0 auto 3rem", position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            type="text"
            className="form-input"
            placeholder="Search by city, state or gym name..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ paddingLeft: "42px", borderRadius: "9999px" }}
          />
        </div>

        {/* City Filter Pills */}
        <div className="loc-cities-pills" style={{ marginBottom: "3rem" }}>
          <button className={`loc-pill ${!query ? "active" : ""}`} onClick={() => setQuery("")}>All Cities</button>
          {cities.map(city => (
            <button
              key={city}
              className={`loc-pill ${query === city ? "active" : ""}`}
              onClick={() => setQuery(city)}
            >{city}</button>
          ))}
        </div>

        <p style={{ marginBottom: "2rem", color: "var(--text-muted)", textAlign: "center", fontSize: "0.9rem" }}>
          Showing <strong style={{ color: "#fff" }}>{filtered.length}</strong> location{filtered.length !== 1 ? "s" : ""}
          {query && ` matching "${query}"`}
        </p>

        {/* Locations Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
            <MapPin size={48} style={{ margin: "0 auto 1rem" }} />
            <h3 style={{ color: "#fff", marginBottom: "0.5rem" }}>No locations found</h3>
            <p>Try a different city or search term.</p>
          </div>
        ) : (
          <div className="loc-card-grid">
            {filtered.map(loc => {
              const amenities: string[] = JSON.parse(loc.amenities);
              return (
                <div key={loc.id} className="glass-card glass-card-hover loc-card">
                  {loc.imageUrl && (
                    <div className="loc-img-wrapper">
                      <img src={loc.imageUrl} alt={loc.name} className="loc-img" />
                      <div className="loc-rating">
                        <Star size={12} className="rating-star" fill="currentColor" style={{ color: "var(--warning)" }} />
                        {loc.rating.toFixed(1)}
                      </div>
                    </div>
                  )}
                  <div className="loc-content">
                    <h3 className="loc-title">{loc.name}</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                        <MapPin size={14} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px" }} />
                        <span>{loc.address}, {loc.city}, {loc.state}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                        <Clock size={14} style={{ color: "var(--success)", flexShrink: 0 }} />
                        <span>{loc.timings}</span>
                      </div>
                      {loc.phone && (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                          <Phone size={14} style={{ color: "var(--warning)", flexShrink: 0 }} />
                          <span>{loc.phone}</span>
                        </div>
                      )}
                    </div>
                    <div className="loc-amenities-tags">
                      {amenities.map((am, i) => (
                        <span key={i} className="loc-amenity-tag">{am}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
