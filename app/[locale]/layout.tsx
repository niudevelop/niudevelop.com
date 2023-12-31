import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// import { unstable_setRequestLocale } from "next-intl/server";

const inter = Inter({ subsets: ["latin"] });
const locales = ["en", "de"];

export const metadata: Metadata = {
  title: "niudevelop.com",
  description: "Niron Uthayakumar - Software Engineer",
};

export default function RootLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
  // unstable_setRequestLocale(locale/);
  return (
    <html lang={locale} className="sm:scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-slate-50 dark:bg-black dark:text-white`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

// Can be imported from a shared config

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
