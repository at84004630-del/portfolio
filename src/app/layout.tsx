import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhinav Tripathi | AI & Systems Software Engineer",
  description:
    "Portfolio of Abhinav Tripathi — AI & Systems Software Engineer and MCA scholar building multi-agent AI orchestrators, voice-first platforms, distributed backends, and edge intelligence in Python, TypeScript, Java, and Rust.",
  keywords: [
    "Abhinav Tripathi",
    "AI Systems Engineer",
    "Python Developer",
    "TypeScript Developer",
    "FastAPI",
    "Next.js",
    "LangGraph",
    "Multi-Agent AI",
    "BriefReady",
    "Pramaan",
    "SAATHI",
    "Wellness",
    "MedTrace",
    "FrontierAtlas",
    "MediSense Edge",
    "Solana Anchor",
  ],
  authors: [{ name: "Abhinav Tripathi" }],
  creator: "Abhinav Tripathi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-1tvp.vercel.app",
    title: "Abhinav Tripathi | AI & Systems Software Engineer",
    description:
      "Multi-agent AI, voice-first platforms, distributed backends, and edge AI. Rank 78/1,400 at Catalyst AI & National Shortlist at SBI Hackathon @ GFF 2026.",
    siteName: "Abhinav Tripathi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhinav Tripathi | AI & Systems Software Engineer",
    description:
      "Engineering resilient backends, multi-agent AI pipelines, and full-stack TypeScript products.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-[#090d16] dark:bg-[#060913] dark:text-[#eef2ff] selection:bg-indigo-500/20 selection:text-indigo-600 dark:selection:text-cyan-300">
        {children}
      </body>
    </html>
  );
}
