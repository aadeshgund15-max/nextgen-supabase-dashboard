import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learning Bento Dashboard",
  description: "A dark Bento learning dashboard powered by Supabase and Framer Motion."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
