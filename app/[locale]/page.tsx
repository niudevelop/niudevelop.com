import Contact from "./components/Contact";
import Hero from "./components/Hero";
import HorizontalRule from "./components/HorizontalRule";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { unstable_setRequestLocale } from "next-intl/server";

export default function Home({ params: { locale } }: { params: { locale: string } }) {
  // console.log("HOME", locale);
  unstable_setRequestLocale(locale);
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
