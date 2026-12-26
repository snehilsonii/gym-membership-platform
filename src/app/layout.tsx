import type { Metadata, Viewport } from "next";
import "./globals.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";

export const metadata: Metadata = {
  title: "AB Fitness Gym | All-India Premium Franchise App",
  description: "Join AB Fitness Gym, India's leading premium fitness franchise. State-of-the-art equipment, All-India gym card access, custom workout plans, and goals tracking in one premium portal.",
  keywords: ["gym", "fitness", "india gym", "workout logger", "workout tracker", "AB Fitness", "personal trainer", "body building"],
  authors: [{ name: "AB Fitness Gym" }],
  openGraph: {
    title: "AB Fitness Gym | Premium All-India Franchise Portal",
    description: "Join AB Fitness Gym. Track your workouts, log metrics, scan your virtual gym card, and access 25+ locations nationwide.",
    type: "website",
    locale: "en_IN",
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>
          {children}
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
