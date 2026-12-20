import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Club Nexus",
  description: "Connecting clubs, empowering communities, creating opportunities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
