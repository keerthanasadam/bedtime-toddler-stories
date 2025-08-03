import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bedtime Stories - Magical Tales for Toddlers",
  description: "Create personalized bedtime stories for toddlers using keywords. Perfect for ages 2-6, each story takes 3-5 minutes to read.",
  keywords: ["bedtime stories", "toddler stories", "children's stories", "personalized stories", "story generator"],
  authors: [{ name: "Bedtime Stories App" }],
  openGraph: {
    title: "Bedtime Stories - Magical Tales for Toddlers",
    description: "Create personalized bedtime stories for toddlers using keywords",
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
      <body className={inter.className}>{children}</body>
    </html>
  );
}