import { useTranslations } from "next-intl";
import Link from "next/link";
import { FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();
  const t = useTranslations("Main");
  return (
    <footer id="footer" className="bg-teal-700 text-white text-xl">
      <section className="max-w-4xl mx-auto p-4 flex flex-col sm:flex-row sm:justify-between">
        <address>
          <h2>Niron Uthayakumar</h2>
          Horster Straße 88
          <br />
          41238 Mönchengladbach
          <br />
          <FaEnvelope className="inline" /> &nbsp;
          <Link href="mailto:info@niudevelop.com">info@niudevelop.com</Link>
          {/* <br />
          Phone: <Link href="tel:+491735956573">0173/5956573</Link> */}
        </address>
        <nav className="hidden md:flex flex-col gap-2" aria-label="footer">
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
        <div className="flex flex-col sm:gap-2">
          <p className="text-right">
            Copyright &copy; <span id="year">{year}</span>
          </p>
          <p className="text-right">All Rights Reserved</p>
        </div>
      </section>
    </footer>
  );
}
