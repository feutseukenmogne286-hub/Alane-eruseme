import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alane Feutseu Kenmogne | Marketing Portfolio",
  description:
    "Online resume and portfolio for Alane Feutseu Kenmogne, marketing student focused on brand and digital strategy.",
  openGraph: {
    title: "Alane Feutseu Kenmogne | Marketing Portfolio",
    description: "Projects, experience, education, and certifications.",
    type: "website",
    url: "https://example.com"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
