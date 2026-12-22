import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AreaScript — Software Engineering Studio & Portfolio",
  description:
    "AreaScript is a software engineering studio and portfolio building scalable mobile applications, distributed backends, and cloud-ready platforms.",
  openGraph: {
    title: "AreaScript — Software Engineering Studio & Portfolio",
    description:
      "Engineering scalable software & digital systems. Featuring TaxiGo, ReadMind AI, cloud architecture, and indie game experiments.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jakarta.variable} ${plexMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#08090C] text-white selection:bg-[#2B7FFF]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
