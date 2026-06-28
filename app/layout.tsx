import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Fraunces } from "next/font/google";
import { LangProvider } from "@/components/lang-provider";
import { Ambient } from "@/components/ambient";
import { CursorAccent } from "@/components/cursor-accent";
import "./globals.css";

// Primary Thai face — modern, no-loop. Noto Sans Thai has wide weight range,
// excellent vowel/tone-mark metrics, and a clean Latin fallback so we don't
// need to ship a second font for in-line Latin words.
const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DearFile — A quiet place for your files, kept inside LINE",
  description:
    "DearFile is a personal cloud locker living inside your LINE OA. Upload photos, receipts, and documents — Claude AI gives each file a clear name and tucks it into the right folder.",
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    title: "DearFile — A quiet place for your files, kept inside LINE",
    description: "A LINE-native cloud locker with AI-written filenames.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f3ee",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${notoThai.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col">
        <LangProvider>
          <Ambient />
          <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
          <CursorAccent />
        </LangProvider>
      </body>
    </html>
  );
}
