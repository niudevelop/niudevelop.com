import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <section
      id="hero"
      className="flex flex-col-reverse justify-center sm:flex-row p-6 items-center gap-8 mb-12 scroll-mt-40 widescreen:section-min-height tallscreen:section-min-height">
      <article className="sm:w-1/2">
        <h2 className="max-w-md text-4xl font-bold text-center sm:text-5xl sm:text-left text-slate-900 dark:text-white">
          {t("h2_1")}&nbsp;
          <span className="text-indigo-700 dark:text-indigo-300">{t("span")}</span>
          &nbsp;{t("h2_2")}
        </h2>
        <p className="max-w-md text-2xl mt-4 text-center sm:text-left text-slate-700 dark:text-slate-400">
          {/* As a seasoned SAP ABAP Senior Developer, I bring a rich tapestry of technical knowledge and innovative solutions to the forefront of
          enterprise technology. */}
          {t("p")}
        </p>
        <p className="max-w-md text-2xl mt-4 text-center sm:text-left text-slate-700 dark:text-slate-400">Think niudevelop.</p>
      </article>
      <Image className="w-1/2" src="/images/niudevelop.png" alt="Cartoonish picture of Niron Uthayakumar" width={200} height={200} priority={true} />
    </section>
  );
}
