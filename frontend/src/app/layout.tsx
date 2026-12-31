import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Merriweather,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Providers from "../components/layout/Providers";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-merriweather",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "SmartOS IIT Gandhinagar | Student Dashboard, Course Planner, Timetable Generator",
  description:
    "SmartOS (incorporating SmartTrack) is a student dashboard for IIT Gandhinagar students to manage timetables, courses, degree requirements, credit analysis, notes, tasks, and competitive programming.",
  keywords: [
    "SmartOS",
    "SmartOS IITGN",
    "SmartTrack",
    "IIT Gandhinagar student dashboard",
    "IITGN timetable generator",
    "IITGN course planner",
    "IIT Gandhinagar curriculum",
  ],
  authors: [{ name: "Himanshu Raj" }],
  icons: {
    icon: "/images/logo.svg",
    apple: "/images/logo.png",
  },
  manifest: "/manifest.json",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${merriweather.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta name="google-site-verification" content="uWUBdoW2g2--PXTa1KLJmSoplZpqsy2P7h0SnH2-9S8" />
      </head>
      <body className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
