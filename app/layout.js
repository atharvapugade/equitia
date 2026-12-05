import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import IntroPreloader from "@/components/layout/IntroPreloader";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://equitia.in"),
  title: {
    default: "Equitia — Balanced Care for Everyday Skin",
    template: "%s | Equitia Skincare",
  },
  description:
    "Thoughtfully crafted, science-backed everyday skincare solutions from Equitia. Explore pH-balanced cleansers, targeted serums, daily benefit cream, and instant hair touch-up care.",
  openGraph: {
    title: "Equitia — Balanced Care for Everyday Skin",
    description:
      "Simple, balanced, science-backed skincare formulas designed for real skin and everyday routines.",
    url: "https://equitia.in",
    siteName: "Equitia",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og/hero-slide-1.jpg",
        width: 1600,
        height: 640,
        alt: "Equitia — Skincare Solved by Clinical Equation",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-ivory text-ink overflow-x-clip">
        <Providers>
          <IntroPreloader />
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
