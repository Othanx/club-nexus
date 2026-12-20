import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Club Nexus | Connecting Clubs. Creating Opportunities.",
    template: "%s | Club Nexus",
  },
  description: "Discover school clubs, connect student leaders and find inter-school events and opportunities across Uganda.",
  applicationName: "Club Nexus",
  keywords: ["Club Nexus", "Uganda schools", "school clubs", "student collaboration", "inter-school events"],
  openGraph: {
    title: "Club Nexus",
    description: "Connecting Clubs. Empowering Communities. Creating Opportunities.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
