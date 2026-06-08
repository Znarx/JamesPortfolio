import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "James Cabrera | Web Developer",
  description: "Full Stack Web Developer & UI/UX Designer — Premium Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">{children}</body>
    </html>
  );
}
