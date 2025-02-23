import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import {ThemeProvider} from "@/components/theme-provider";

const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
  title: "Medipedia - Drug Information Search",
  description: "Search for detailed information about prescription and over-the-counter medications. Find drug safety, dosage, and warnings from FDA-approved sources.",
  keywords: "drug information, medication search, prescription drugs, over-the-counter medicines, drug safety, FDA database",
  authors: [{name: "Medipedia"}],
  openGraph: {
    title: "Medipedia - Drug Information Search",
    description: "Search for detailed information about prescription and over-the-counter medications",
    type: "website",
    siteName: "Medipedia",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medipedia - Drug Information Search",
    description: "Search for detailed information about prescription and over-the-counter medications",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  verification: {
    google: "verification_token", // Add your Google Search Console verification token
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
