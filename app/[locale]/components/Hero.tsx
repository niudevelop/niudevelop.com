import Image from "next/image";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { FaEnvelope, FaLinkedin } from "react-icons/fa";

type Props = {
  locale: string;
};

export default function Hero({ locale }: Props) {
  const t = useTranslations("Hero");
  return (
    <>
      <section
        id="hero"
        className="flex flex-col-reverse justify-center md:flex-row p-6 items-center gap-8 mb-12 scroll-mt-40 widescreen:section-min-height tallscreen:section-min-height">
        <article className="md:w-1/2">
          <h2 className="max-w-md text-4xl font-bold text-center md:text-5xl md:text-left text-slate-900 dark:text-white">
            {t("h2_1")}&nbsp;
            <br />
            {t("h2_2")}
            <span className="text-indigo-700 dark:text-indigo-300">{t("span")}</span>
            &nbsp;{t("h2_3")}
          </h2>
          <p className="max-w-md text-2xl mt-4 text-center md:text-left text-slate-700 dark:text-slate-400">
            {/* As a seasoned SAP ABAP Senior Developer, I bring a rich tapestry of technical knowledge and innovative solutions to the forefront of
          enterprise technology. */}
            {t("p")}
          </p>
          {/* <p className="max-w-md text-2xl mt-4 text-center sm:text-left text-slate-500 dark:text-slate-400">Think niudevelop.</p> */}
          <div className="flex flex-row gap-5 mt-5 justify-center md:justify-normal">
            <Link href="mailto:me@niudevelop.com">
              <FaEnvelope title="Send Email to Niron" className="text-4xl text-slate-900 dark:text-white" />
            </Link>
            <Link target="_blank" href="https://www.linkedin.com/in/niudevelop/">
              <FaLinkedin title="Linkedin Profile" className="text-4xl text-slate-900 dark:text-white" />
            </Link>
            <Link
              href={`/docs/${locale}/niron-resume-long.pdf`}
              download={"resume"}
              className="border-solid  border-slate-900 dark:border-none bg-teal-700 hover:bg-teal-600 active:bg-teal-500 inline-flex items-center  text-white font-bold py-2 px-4 rounded shadow-xl ">
              <svg className="fill-current w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
              </svg>
              <span>{t("resume")}</span>
            </Link>
          </div>
        </article>
        <Image
          className="w-1/2"
          src="/images/niudevelop.png"
          alt="Cartoonish picture of Niron Uthayakumar"
          width={200}
          height={200}
          priority={true}
        />
      </section>
    </>
  );
}
