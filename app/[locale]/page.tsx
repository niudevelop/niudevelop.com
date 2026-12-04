import Contact from "./components/Contact";
import Hero from "./components/Hero";
import HorizontalRule from "./components/HorizontalRule";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { setRequestLocale } from "next-intl/server";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main className="max-w-5xl mx-auto">
      <Hero locale={locale} />
      <HorizontalRule />
      <Projects locale={locale} />
      <HorizontalRule />
      <Skills />
      <HorizontalRule />
      <Contact />
    </main>
  );
}
