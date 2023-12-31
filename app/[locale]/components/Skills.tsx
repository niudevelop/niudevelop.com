import { useTranslations } from "next-intl";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter, FaJava } from "react-icons/fa";
import { SiSap, SiJavascript, SiPython, SiPytorch, SiNextdotjs, SiKotlin, SiTypescript, SiPostgresql, SiHtml5, SiCss3 } from "react-icons/si";

export default function Skills() {
  const t = useTranslations("Main");
  return (
    <section id="skills" className="p-6 my-12 scroll-mt-20 widescreen:section-min-height tallscreen:section-min-height">
      <h2 className="text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white">{t("skills")}</h2>
      {/* <h3 className="text-4xl font-bold text-center sm:text-2xl mb-6 text-slate-900 dark:text-white">Hardskills</h3> */}
      <div className="flex flex-col sm:flex-row justify-center sm:justify-evenly align-middle gap-4 text-black dark:text-white text-6xl h-40 md:h-52 border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full">
        {/* <h3 className="font-semibold text-sm sm:text-md md:text-lg mb-1">
          <Link className="underline hover:opacity-90" href={{ pathname: "/projects/[projectId]", params: { projectId: project.id } }}>
            {project.title}
          </Link>
        </h3>
        <p className="hidden leading-tight text-sm sm:block sm:text-md md:text-lg text-justify w-full">
          {startDate} - {endDate}
        </p> */}
        <SiSap />
        <SiJavascript />
        <FaJava />
        <SiPython />
        <SiPytorch />
        <SiNextdotjs />
        <SiKotlin />
        <SiTypescript />
        <SiPostgresql />
        <SiHtml5 />
        <SiCss3 />
      </div>
    </section>
  );
}
