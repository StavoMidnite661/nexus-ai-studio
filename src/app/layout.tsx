import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus AI Studio - Multi-Modal AI Creative Studio",
  description: "Experience the future of AI creativity. Chat with AI, generate stunning images, analyze visuals, synthesize speech, and search the web - all in one beautiful interface.",
  keywords: ["Nexus AI", "AI Studio", "Image Generation", "Chat AI", "Text to Speech", "Web Search", "Image Analysis", "AI Creative Tools"],
  authors: [{ name: "Nexus AI Team" }],
  icons: {
    icon: "/nexus-logo.png",
  },
  openGraph: {
    title: "Nexus AI Studio",
    description: "Multi-Modal AI Creative Studio - Your creative AI powerhouse",
    url: "https://nexus-ai.studio",
    siteName: "Nexus AI Studio",
    type: "website",
    images: ["/nexus-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus AI Studio",
    description: "Multi-Modal AI Creative Studio - Your creative AI powerhouse",
    images: ["/nexus-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
