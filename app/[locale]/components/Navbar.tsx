"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenu = useRef<HTMLDivElement>(null);
  const hamburgerButton = useRef<HTMLButtonElement>(null);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    hamburgerButton.current?.classList.toggle("toggle-btn");
    mobileMenu.current?.classList.toggle("flex");
    mobileMenu.current?.classList.toggle("hidden");
  };
  const t = useTranslations("Main");

  return (
    <header className="bg-teal-700 text-white sticky top-0 z-10">
      <section className="max-w-4xl mx-auto p-4 flex justify-between items-center">
        <h1 className="text-3xl font-medium">
          <Link href="/#hero"> 💻 &lt;niudevelop /&gt;</Link>
        </h1>
        <div>
          <button
            ref={hamburgerButton}
            aria-label="Toggle Menu"
            id="hamburger-button"
            className="text-3xl md:hidden cursor-pointer relative w-8 h-8"
            onClick={(e) => toggleMenu()}>
            {/* {<!-- &#9776; --> */}
            <div className="bg-white w-8 h-1 absolute top-4 rounded -mt-0.5 transition-all duration-500 before:content-[''] before:bg-white before:h-1 before:w-8 before:rounded before:absolute before:transition-all before:duration-500 before:-translate-x-4 before:-translate-y-3 after:content-[''] after:bg-white after:h-1 after:w-8 after:rounded after:absolute after:transition-all after:duration-500 after:-translate-x-4 after:translate-y-3"></div>
          </button>
          <nav className="hidden md:block space-x-8 text-xl" aria-label="main">
            <Link href="/#projects" className="hover:opacity-90">
              {t("projects")}
            </Link>
            <Link href="/#skills" className="hover:opacity-90">
              {t("skills")}
            </Link>
            <Link href="/#contact" className="hover:opacity-90">
              {t("contact")}
            </Link>
          </nav>
        </div>
      </section>
      <section
        ref={mobileMenu}
        onClick={(e) => toggleMenu()}
        id="mobile-menu"
        className="absolute top-68 bg-black w-full text-5xl flex-col justify-center origin-top animate-open-menu hidden">
        {/* <!-- <button className="text-8xl self-end px-6">&times;</button> --> */}
        <nav className="flex flex-col min-h-screen items-center py-8" aria-label="mobile">
          <Link href="/#hero" className="w-full text-center py-6 hover:opacity-90">
            {t("home")}
          </Link>
          <Link href="/#projects" className="w-full text-center py-6 hover:opacity-90">
            {t("projects")}
          </Link>
          <Link href="/#skills" className="w-full text-center py-6 hover:opacity-90">
            {t("skills")}
          </Link>
          <Link href="/#contact" className="w-full text-center py-6 hover:opacity-90">
            {t("contact")}
          </Link>
          <Link href="/#footer" className="w-full text-center py-6 hover:opacity-90">
            {t("legal")}
          </Link>
        </nav>
      </section>
    </header>
  );
}
