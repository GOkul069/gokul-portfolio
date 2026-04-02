import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gokul Reddy — Data Analyst & Business Systems Analyst",
  description:
    "Portfolio of Gokul Reddy Girish Kumar — Data-focused BSA with 4+ years turning complex data into governed, scalable solutions. SQL, Python, Tableau, Machine Learning.",
  keywords: [
    "Data Analyst",
    "Business Systems Analyst",
    "SQL",
    "Python",
    "Tableau",
    "Machine Learning",
    "ETL",
    "Data Engineering",
  ],
  authors: [{ name: "Gokul Reddy Girish Kumar" }],
  openGraph: {
    title: "Gokul Reddy — Data Analyst & Business Systems Analyst",
    description: "Turning complex data into governed, scalable solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
