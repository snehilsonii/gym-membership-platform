'use client';

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Check, X, AlertCircle, CreditCard } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  slug: string;
  price: number;
  duration: number;
  tier: string;
  description: string;
  features: string;
  popular: boolean;
}

export default function PricingCards({ plans }: { plans: Plan[] }) {
  const { data: session } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState<string | null>(null);
  const [mockModal, setMockModal] = useState<{
    planId: string;
    planName: string;
    amount: number;
    orderId: string;
  } | null>(null);
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);

  const handleSubscribe = async (plan: Plan) => {
    if (!session) {
      router.push(`/login?callbackUrl=/`);
      return;
    }
    setError("");
    setLoading(plan.id);

    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create order.");
        setLoading(null);
        return;
      }

      if (data.isMock) {
        setMockModal({
          planId: plan.id,
          planName: data.planName,
          amount: data.amount,
          orderId: data.orderId,
        });
        setLoading(null);
      } else {
        // Load real Razorpay widget
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);
        script.onload = () => {
          const options = {
            key: data.keyId,
            amount: data.amount * 100,
            currency: "INR",
            name: "AB Fitness Gym",
            description: `${data.planName} Subscription`,
            order_id: data.orderId,
            handler: async (response: any) => {
              await verifyPayment(
                plan.id,
                data.orderId,
                response.razorpay_payment_id,
                response.razorpay_signature
              );
            },
            theme: { color: "#8b5cf6" },
          };
          const rzp = new (window as any).Razorpay(options);
          rzp.open();
        };
        setLoading(null);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(null);
    }
  };

  const verifyPayment = async (
    planId: string,
    orderId: string,
    paymentId: string,
    signature: string
  ) => {
    setVerifying(true);
    try {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentId,
          razorpaySignature: signature,
          planId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setMockModal(null);
        router.push("/dashboard/membership");
      } else {
        setError(data.error || "Payment verification failed.");
      }
    } catch (err) {
      setError("Verification failed. Please contact support.");
    } finally {
      setVerifying(false);
    }
  };

  const handleSimulateSuccess = async () => {
    if (!mockModal) return;
    await verifyPayment(
      mockModal.planId,
      mockModal.orderId,
      "mock_payment_" + Date.now(),
      "mock_signature"
    );
  };

  return (
    <>
      {error && (
        <div className="error-banner" style={{ maxWidth: "600px", margin: "0 auto 2rem auto" }}>
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{error}</span>
        </div>
      )}

      <div className="pricing-grid">
        {plans.map((plan) => {
          const features: string[] = JSON.parse(plan.features);
          return (
            <div
              key={plan.id}
              className={`glass-card pricing-card ${plan.popular ? "popular" : ""}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}

              <div>
                <div className="plan-header">
                  <div className="plan-tier">{plan.tier}</div>
                  <h3 className="plan-name">{plan.name}</h3>
                  <div className="plan-price-container">
                    <span className="plan-currency">₹</span>
                    <span className="plan-price">{plan.price.toLocaleString("en-IN")}</span>
                    <span className="plan-duration">/month</span>
                  </div>
                  <p className="plan-desc">{plan.description}</p>
                </div>

                <ul className="plan-features-list">
                  {features.map((feat, idx) => (
                    <li key={idx} className="plan-feature-item">
                      <Check size={16} className="check-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`btn btn-lg ${plan.popular ? "btn-primary" : "btn-outline"}`}
                style={{ width: "100%" }}
                onClick={() => handleSubscribe(plan)}
                disabled={loading === plan.id}
              >
                {loading === plan.id ? "Processing..." : session ? `Subscribe — ₹${plan.price}/mo` : "Login to Subscribe"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Sandbox Simulator Modal */}
      {mockModal && (
        <div className="mock-overlay" onClick={() => !verifying && setMockModal(null)}>
          <div className="mock-modal glass-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="mock-close-btn"
              onClick={() => !verifying && setMockModal(null)}
              disabled={verifying}
            >
              <X size={20} />
            </button>

            <div className="mock-header">
              <CreditCard size={32} className="mock-icon" />
              <h3>Sandbox Checkout Simulator</h3>
              <p className="text-muted" style={{ fontSize: "0.85rem" }}>Dev mode — No real charges will be made</p>
            </div>

            <div className="mock-details">
              <div className="mock-detail-row">
                <span>Plan</span>
                <strong>{mockModal.planName}</strong>
              </div>
              <div className="mock-detail-row">
                <span>Amount</span>
                <strong>₹{mockModal.amount.toLocaleString("en-IN")}/month</strong>
              </div>
              <div className="mock-detail-row">
                <span>Order ID</span>
                <code style={{ fontSize: "0.75rem" }}>{mockModal.orderId}</code>
              </div>
            </div>

            <div className="mock-actions">
              <button
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
                onClick={handleSimulateSuccess}
                disabled={verifying}
              >
                {verifying ? "Activating..." : "✓ Simulate Success"}
              </button>
              <button
                className="btn btn-secondary btn-lg"
                style={{ flex: 1 }}
                onClick={() => setMockModal(null)}
                disabled={verifying}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
