import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB Course Registration | Rifatur Rahman",
  description: "AWT Final Lab Task 1 - Rifatur Rahman, 23-50462-1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
