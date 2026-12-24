import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Club Nexus | Connecting Clubs. Creating Opportunities.",
    template: "%s | Club Nexus",
  },
  description: "Discover school clubs, connect student leaders and find inter-school events and opportunities across Uganda.",
  applicationName: "Club Nexus",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], shortcut: ["/favicon.svg"] },
  keywords: ["Club Nexus", "Uganda schools", "school clubs", "student collaboration", "inter-school events"],
  openGraph: {
    title: "Club Nexus",
    description: "Connecting Clubs. Empowering Communities. Creating Opportunities.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={manrope.variable}><body>{children}<ThemeToggle /></body></html>;
}
