import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KILLERQUEEN ⚡ Andy Chen",
  description:
    "EE M.S. @ USC. Building Franklin & ClawRouter at BlockRun.AI. ML · NLP · Distributed Systems.",
  openGraph: {
    title: "KILLERQUEEN — Andy Chen",
    description: "Building the rails for autonomous agents.",
    type: "website",
    images: ["/avatar.png"],
  },
  icons: {
    icon: "/avatar.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative">
        <div className="bg-grid" />
        <div className="bg-glow" />
        <div className="grain" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
