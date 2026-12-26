import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import "./membership.css";
import { CreditCard, ArrowRight } from "lucide-react";

function QRCodeSVG({ value }: { value: string }) {
  // Simple visual QR placeholder
  return (
    <div className="qr-code" title={value}>
      <svg viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" width="60" height="60">
        <rect x="0" y="0" width="9" height="9" fill="#000" />
        <rect x="1" y="1" width="7" height="7" fill="#fff" />
        <rect x="2" y="2" width="5" height="5" fill="#000" />
        <rect x="12" y="0" width="9" height="9" fill="#000" />
        <rect x="13" y="1" width="7" height="7" fill="#fff" />
        <rect x="14" y="2" width="5" height="5" fill="#000" />
        <rect x="0" y="12" width="9" height="9" fill="#000" />
        <rect x="1" y="13" width="7" height="7" fill="#fff" />
        <rect x="2" y="14" width="5" height="5" fill="#000" />
        <rect x="11" y="11" width="2" height="2" fill="#000" />
        <rect x="14" y="11" width="2" height="2" fill="#000" />
        <rect x="17" y="11" width="2" height="2" fill="#000" />
        <rect x="11" y="14" width="2" height="2" fill="#000" />
        <rect x="14" y="14" width="5" height="2" fill="#000" />
        <rect x="11" y="17" width="5" height="2" fill="#000" />
        <rect x="17" y="14" width="2" height="5" fill="#000" />
      </svg>
    </div>
  );
}

export default async function MembershipPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;

  const membership = await db.membership.findFirst({
    where: { userId, status: "ACTIVE" },
    include: { plan: true },
    orderBy: { createdAt: "desc" },
  });

  const payments = await db.payment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const tierClass = membership
    ? membership.plan.tier.toLowerCase()
    : "silver";

  return (
    <>
      <header className="dashboard-header">
        <h1 className="dashboard-page-title">My Membership</h1>
        {membership && <span className="badge badge-active">Active</span>}
      </header>

      <div className="dashboard-content">
        {membership ? (
          <>
            <h2 className="recent-section-title" style={{ marginBottom: "1.5rem" }}>
              Virtual Gym Card
            </h2>

            {/* Virtual Gym Card */}
            <div className="gym-card-wrapper">
              <div className={`gym-card ${tierClass}`}>
                <div className="card-top">
                  <div className="card-logo">AB FITNESS</div>
                  <div className="card-tier-badge">{membership.plan.tier} MEMBER</div>
                </div>

                <div className="card-number">
                  {membership.cardNumber.replace(/-/g, "  ·  ")}
                </div>

                <div className="card-bottom">
                  <div>
                    <div className="card-holder-label">Card Holder</div>
                    <div className="card-holder-name">
                      {session?.user?.name || "Member"}
                    </div>
                  </div>
                  <QRCodeSVG value={membership.cardNumber} />
                  <div className="card-validity">
                    <div className="card-validity-label">Valid Until</div>
                    <div className="card-validity-date">
                      {new Date(membership.endDate).toLocaleDateString("en-IN", {
                        month: "2-digit",
                        year: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Membership Details Grid */}
            <div className="membership-info-grid">
              <div className="membership-info-item">
                <div className="membership-info-label">Plan Name</div>
                <div className="membership-info-value">{membership.plan.name}</div>
              </div>
              <div className="membership-info-item">
                <div className="membership-info-label">Plan Tier</div>
                <div className="membership-info-value">{membership.plan.tier}</div>
              </div>
              <div className="membership-info-item">
                <div className="membership-info-label">Start Date</div>
                <div className="membership-info-value">
                  {new Date(membership.startDate).toLocaleDateString("en-IN", {
                    day: "numeric", month: "long", year: "numeric"
                  })}
                </div>
              </div>
              <div className="membership-info-item">
                <div className="membership-info-label">Expiry Date</div>
                <div className="membership-info-value">
                  {new Date(membership.endDate).toLocaleDateString("en-IN", {
                    day: "numeric", month: "long", year: "numeric"
                  })}
                </div>
              </div>
              <div className="membership-info-item">
                <div className="membership-info-label">Card Number</div>
                <div className="membership-info-value" style={{ fontFamily: "monospace" }}>
                  {membership.cardNumber}
                </div>
              </div>
              <div className="membership-info-item">
                <div className="membership-info-label">Monthly Price</div>
                <div className="membership-info-value">
                  ₹{membership.plan.price.toLocaleString("en-IN")}/mo
                </div>
              </div>
            </div>

            {/* Payment History */}
            <h2 className="recent-section-title">Payment History</h2>
            {payments.length > 0 ? (
              <div className="payment-table-wrapper">
                <table className="payment-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>
                          {p.razorpayOrderId.slice(0, 20)}...
                        </td>
                        <td>₹{p.amount.toLocaleString("en-IN")}</td>
                        <td>
                          <span
                            className={`badge ${
                              p.status === "SUCCESS"
                                ? "badge-active"
                                : p.status === "PENDING"
                                ? "badge-pending"
                                : "badge-expired"
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td>
                          {new Date(p.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric", month: "short", year: "numeric"
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted">No payment history yet.</p>
            )}
          </>
        ) : (
          <div className="empty-state no-membership-card">
            <CreditCard size={56} className="empty-icon" />
            <h3>No Active Membership</h3>
            <p>You don't have an active membership. Browse our plans and start your fitness journey today!</p>
            <Link href="/#pricing-section" className="btn btn-primary btn-lg">
              Browse Plans <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
