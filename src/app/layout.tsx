import type { Metadata } from "next";
import React from "react";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
