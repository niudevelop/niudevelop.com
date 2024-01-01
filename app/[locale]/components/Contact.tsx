import { useTranslations } from "next-intl";
import Link from "next/link";
import { FaEnvelope, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const t = useTranslations("Main");
  return (
    <section id="contact" className="p-6 my-12 scroll-mt-20">
      <div className="flex flex-col gap-8">
        <h2 className="text-4xl text-left font-bold  sm:text-5xl mb-6 text-slate-900 dark:text-white">{t("contact")}</h2>
        <p className="text-black dark:text-white text-left text-xl">{t("contact_paragraph")}</p>
        <div className="flex flex-row gap-5">
          <Link href="mailto:me@niudevelop.com">
            <FaEnvelope title="Send Email to Niron" className="text-4xl text-slate-900 dark:text-white" />
          </Link>
          <Link target="_blank" href="https://www.linkedin.com/in/niudevelop/">
            <FaLinkedin title="Linkedin Profile" className="text-4xl text-slate-900 dark:text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
