import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Relief HVAC | Heating & Cooling Experts",
  description:
    "Relief HVAC provides professional heating, ventilation, and air conditioning services for residential and commercial clients.",
  keywords: ["HVAC", "Air Conditioning", "Heating", "Ventilation"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}