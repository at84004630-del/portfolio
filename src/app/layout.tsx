import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhinav Tripathi — Software & AI Engineer",
  description:
    "Portfolio of Abhinav Tripathi. I build thoughtful AI apps, voice tools, and dependable web software in Python, TypeScript, and Java.",
  keywords: [
    "Abhinav Tripathi",
    "Software Engineer",
    "AI Engineer",
    "Python",
    "TypeScript",
    "Next.js",
    "BriefReady",
    "Pramaan",
    "Wellness",
    "SAATHI",
    "MedTrace",
  ],
  authors: [{ name: "Abhinav Tripathi" }],
  creator: "Abhinav Tripathi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-1tvp.vercel.app",
    title: "Abhinav Tripathi — Software & AI Engineer",
    description:
      "Turning messy real-world workflows into fast, reliable web & AI apps.",
    siteName: "Abhinav Tripathi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhinav Tripathi — Software & AI Engineer",
    description:
      "Turning messy real-world workflows into fast, reliable web & AI apps.",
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
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else if (saved === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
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
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B] dark:bg-[#111110] dark:text-[#F5F4F0] selection:bg-[#EA580C]/15 selection:text-[#C2410C] dark:selection:text-[#FB923C]">
        {children}
      </body>
    </html>
  );
}
