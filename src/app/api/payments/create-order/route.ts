import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import { razorpay } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planId } = await req.json();
    if (!planId) {
      return NextResponse.json({ error: "Plan ID is required" }, { status: 400 });
    }

    const plan = await db.plan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      return NextResponse.json({ error: "Plan not found" }, { status: 404 });
    }

    const amount = plan.price;
    const isPlaceholderKey =
      !process.env.RAZORPAY_KEY_ID ||
      process.env.RAZORPAY_KEY_ID === "rzp_test_yourkeyhere" ||
      !process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_KEY_SECRET === "your_secret_here";

    let orderId = "";
    let isMock = false;

    if (isPlaceholderKey) {
      isMock = true;
      orderId = `order_mock_${Math.random().toString(36).substring(2, 15)}`;
    } else {
      try {
        const order = await razorpay.orders.create({
          amount: amount * 100, // Razorpay works in paise
          currency: "INR",
          receipt: `receipt_${Date.now()}`,
        });
        orderId = order.id;
      } catch (err) {
        console.error("Razorpay order creation failed, falling back to mock:", err);
        isMock = true;
        orderId = `order_mock_${Math.random().toString(36).substring(2, 15)}`;
      }
    }

    // Insert PENDING payment record
    const userId = (session.user as any).id;
    await db.payment.create({
      data: {
        userId,
        amount,
        currency: "INR",
        status: "PENDING",
        razorpayOrderId: orderId,
        description: `Subscription to ${plan.name} (${plan.tier})`,
      },
    });

    return NextResponse.json({
      isMock,
      orderId,
      amount,
      planName: plan.name,
      planTier: plan.tier,
      keyId: isMock ? "mock_key_id" : process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Create order API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
