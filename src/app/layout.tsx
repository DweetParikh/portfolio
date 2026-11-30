import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono, Gochi_Hand } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { site } from "@/content/site";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-hand",
  // Nothing on a phone's first screen uses it, so it should not delay what does
  preload: false,
});

const marker = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marker",
});

const { title, description, url, twitterCreator } = site.meta;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: site.hero.name }],
  alternates: { canonical: "/" },
  // The social image comes from opengraph-image.tsx
  openGraph: { type: "website", url: "/", siteName: site.hero.name, title, description },
  twitter: { card: "summary_large_image", creator: twitterCreator, title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.themeColor.light },
    { media: "(prefers-color-scheme: dark)", color: site.themeColor.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets the class on <html> before hydration
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${hand.variable} ${marker.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
