import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import React from "react";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Banani Shewly | Python & Machine Learning Developer",
  description:
    "Portfolio of Banani Shewly — Python & Machine Learning Developer, Data Analyst, and Team Leader at Assurex e-Consultants. Based in Baruipur, West Bengal, India.",
  keywords: [
    "Banani Shewly",
    "Python Developer",
    "Machine Learning",
    "Data Analysis",
    "SQL",
    "MySQL",
    "PHP",
    "Power BI",
    "Tableau",
    "Portfolio",
    "West Bengal",
  ],
  authors: [{ name: "Banani Shewly" }],
  openGraph: {
    title: "Banani Shewly | Python & Machine Learning Developer",
    description:
      "Portfolio of Banani Shewly — Python & Machine Learning Developer, Data Analyst, and Team Leader",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
