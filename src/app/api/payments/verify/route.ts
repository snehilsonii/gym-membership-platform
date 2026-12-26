import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import crypto from "crypto";
import { generateGymCardNumber } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, planId } = await req.json();
    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !planId) {
      return NextResponse.json({ error: "Missing required verification fields" }, { status: 400 });
    }

    const userId = (session.user as any).id;
    let isValid = false;

    // 1. Signature Verification Check
    if (razorpayOrderId.startsWith("order_mock_")) {
      // Mock Sandbox Simulator verification bypass
      isValid = razorpaySignature === "mock_signature";
    } else {
      // Real Razorpay signature verification
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (!secret) {
        return NextResponse.json({ error: "Razorpay secret key not configured" }, { status: 500 });
      }

      const generatedSignature = crypto
        .createHmac("sha256", secret)
        .update(razorpayOrderId + "|" + razorpayPaymentId)
        .digest("hex");

      isValid = generatedSignature === razorpaySignature;
    }

    // 2. Process Verification Outcome
    if (isValid) {
      const plan = await db.plan.findUnique({
        where: { id: planId },
      });

      if (!plan) {
        return NextResponse.json({ error: "Associated plan not found" }, { status: 404 });
      }

      // Update payment record to SUCCESS
      const payment = await db.payment.update({
        where: { razorpayOrderId },
        data: {
          status: "SUCCESS",
          razorpayPaymentId,
          razorpaySignature,
        },
      });

      // Calculate membership duration
      const startDate = new Date();
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + plan.duration);

      // Create new ACTIVE Membership
      const cardNumber = generateGymCardNumber();
      const membership = await db.membership.create({
        data: {
          userId,
          planId,
          status: "ACTIVE",
          cardNumber,
          startDate,
          endDate,
          autoRenew: true,
        },
      });

      // Link payment to membership
      await db.payment.update({
        where: { id: payment.id },
        data: {
          membershipId: membership.id,
        },
      });

      return NextResponse.json({
        success: true,
        message: "Payment verified and membership activated!",
        cardNumber,
      });
    } else {
      // Payment verification failed - mark payment record as FAILED
      await db.payment.update({
        where: { razorpayOrderId },
        data: {
          status: "FAILED",
        },
      });

      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }
  } catch (error) {
    console.error("Payment verification API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
