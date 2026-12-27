import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { MotionProvider } from "@/components/ui/motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QuickViewModal } from "@/components/commerce/QuickViewModal";
import { CompareDrawer } from "@/components/commerce/CompareDrawer";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { WishlistDrawer } from "@/components/commerce/WishlistDrawer";
import { ToastFeedback } from "@/components/commerce/ToastFeedback";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LIRAAH — Modern Minimalist Essentials for Everyday Living",
    template: "%s · LIRAAH",
  },
  description:
    "Discover thoughtfully crafted home, desk, carry, and wellness essentials designed with Apple-inspired clarity and effortless navigation for every generation.",
  applicationName: "LIRAAH",
  keywords: [
    "home essentials",
    "desk organizer",
    "carry pouch",
    "wellness care",
    "minimalist home",
  ],
  authors: [{ name: "LIRAAH" }],
  openGraph: {
    type: "website",
    siteName: "LIRAAH",
    title: "LIRAAH — Modern Minimalist Essentials for Everyday Living",
    description:
      "Thoughtfully crafted essentials for calm homes, focused desks, and effortless journeys.",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#047857",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#111827]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#064E3B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <StoreProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <div className="hidden sm:block">
              <Footer />
            </div>
            <QuickViewModal />
            <CompareDrawer />
            <CartDrawer />
            <WishlistDrawer />
            <ToastFeedback />
          </StoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}