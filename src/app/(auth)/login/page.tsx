'use client';

import React, { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Lock, Mail } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const registered = searchParams.get("registered") === "1";
  const errorQuery = searchParams.get("error");
  const queryError =
    errorQuery === "CredentialsSignin"
      ? "Invalid email or password. Please try again."
      : errorQuery || "";

  const displayError = error || (!submitted ? queryError : "");
  const showRegisteredInfo = registered && !submitted && !displayError;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setError("");
    
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email: email.toLowerCase(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error || "Invalid email or password.");
      } else if (res?.ok) {
        router.push(callbackUrl);
        router.refresh();
      } else {
        setError("Login failed. Please check your credentials and try again.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-header">
        <h1>Welcome Back</h1>
        <p>Login to track your workout and membership</p>
      </div>

      {showRegisteredInfo && (
        <div
          className="error-banner"
          style={{
            backgroundColor: "var(--success-bg)",
            borderColor: "var(--success-border)",
            color: "var(--success)",
          }}
        >
          <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
          <span>Account created successfully! Please log in with your credentials.</span>
        </div>
      )}

      {displayError && (
        <div className="error-banner">
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{displayError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ position: "relative" }}>
          <label className="form-label" htmlFor="email">Email Address</label>
          <div style={{ position: "relative" }}>
            <Mail size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ paddingLeft: "40px" }}
              required
            />
          </div>
        </div>

        <div className="form-group" style={{ position: "relative" }}>
          <label className="form-label" htmlFor="password">Password</label>
          <div style={{ position: "relative" }}>
            <Lock size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingLeft: "40px" }}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "1.5rem" }}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login to Portal"}
        </button>
      </form>

      <div className="auth-footer-link">
        Don&apos;t have an account? <Link href="/register">Sign up here</Link>
      </div>
      <div className="auth-footer-link" style={{ marginTop: "0.75rem" }}>
        <Link href="/">← Back to Home</Link>
      </div>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-muted" style={{ textAlign: "center", padding: "2rem" }}>Loading portal login...</div>}>
      <LoginForm />
    </Suspense>
  );
}
