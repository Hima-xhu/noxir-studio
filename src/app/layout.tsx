import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeInitializer } from "@/components/effects/ThemeInitializer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOXIR Studio — AI-Powered Creator Platform",
  description:
    "The ultimate AI-powered platform for video editors, anime editors, and digital creators. Manage projects, generate AI ideas, showcase portfolios, and collaborate with teams.",
  keywords: [
    "video editing",
    "anime editor",
    "creator platform",
    "AI editing",
    "portfolio",
    "content creator",
    "project management",
  ],
  authors: [{ name: "NOXIR Studio" }],
  openGraph: {
    title: "NOXIR Studio — AI-Powered Creator Platform",
    description:
      "The ultimate AI-powered platform for video editors, anime editors, and digital creators.",
    type: "website",
    siteName: "NOXIR Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeInitializer />
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--surface)",
              border: "1px solid var(--border-color)",
              color: "var(--foreground)",
            },
          }}
        />
      </body>
    </html>
  );
}
