import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { unstable_setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider, useMessages } from "next-intl";
import pick from "lodash/pick";
import { locales } from "@/navigation";

const inter = Inter({ subsets: ["latin"] });
// const locales = ["en", "de"];

export const metadata: Metadata = {
  title: "niudevelop.com",
  description: "Niron Uthayakumar - Software Engineer",
};

export default function RootLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const messages = useMessages();
  return (
    <html lang={locale} className="sm:scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-slate-50 dark:bg-black dark:text-white`}>
        <NextIntlClientProvider messages={pick(messages, "Main")}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
