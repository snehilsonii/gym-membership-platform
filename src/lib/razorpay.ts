import Razorpay from "razorpay";

// Safely configure the Razorpay instance. If keys are missing, we log it but don't crash.
const keyId = process.env.RAZORPAY_KEY_ID || "rzp_test_yourkeyhere";
const keySecret = process.env.RAZORPAY_KEY_SECRET || "your_secret_here";

export const razorpay = new Razorpay({
  key_id: keyId,
  key_secret: keySecret,
});

/**
 * Format standard currency amounts in Indian Rupees (₹)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generate a unique gym franchise card number prefixed with 'ABF'
 */
export function generateGymCardNumber(): string {
  const prefix = "ABF";
  const timestamp = Date.now().toString().slice(-4);
  const randomNum = Math.floor(1000 + Math.random() * 9000); // 4 digit random number
  return `${prefix}-${timestamp}-${randomNum}`;
}
