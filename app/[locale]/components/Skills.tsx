import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter, FaJava } from "react-icons/fa";
import {
  SiSap,
  SiJavascript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiKotlin,
  SiTypescript,
  SiPostgresql,
  SiHtml5,
  SiCss3,
  SiPrisma,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiSqlite,
  SiRedis,
} from "react-icons/si";
import SAPUI5Icon from "./SAPUI5Icon";

export default function Skills() {
  const t = useTranslations("Main");
  return (
    <section id="skills" className="p-6 my-12 scroll-mt-20 widescreen:section-min-height tallscreen:section-min-height">
      <h2 className="text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white">{t("skills")}</h2>
      <div className="flex flex-col items-center py-12 sm:py-12 gap-10 border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h2 className="text-center text-lg font-semibold leading-8 text-black dark:text-white">Certificates</h2>
        <div className="w-full grid grid-cols-2 place-items-start gap-x-10 sm:grid-cols-4 text-6xl">
          <div className="flex flex-col items-center ">
            <Link href="https://www.credly.com/badges/5e681ac4-25b0-4a38-a227-05a7b7d1e52c/public_url">
              <Image
                src="/images/sap-certified-development-associate-abap-7-50.png"
                alt="SAP Certified Development Associate ABAP 7.50"
                width={150}
                height={150}
                priority={true}
              />
            </Link>
            <p className="text-base text-center text-black dark:text-white">SAP Certified Development Associate - ABAP with SAP NetWeaver 7.50</p>
          </div>
          <div className="flex flex-col items-center">
            <Link href="https://www.credly.com/badges/dd46aaa6-b4a7-4b33-84be-d0a79bec93ab/public_url">
              <Image
                src="/images/sap-certified-development-associate-sap-fiori-application-developer.1.png"
                alt=" SAP Certified Development Associate - SAP Fiori Application Developer 1"
                width={150}
                height={150}
                priority={true}
              />
            </Link>
            <p className="text-base text-center text-black dark:text-white">
              SAP Certified Development Associate - SAP Fiori Application Developer 1
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Link href="https://www.credly.com/badges/391ee418-ab17-4066-ae0a-eca0b78838ec/public_url">
              <Image
                src="/images/sap-certified-development-associate-sap-fiori-application-developer.2.png"
                alt=" SAP Certified Development Associate - SAP Fiori Application Developer 2"
                width={150}
                height={150}
                priority={true}
              />
            </Link>
            <p className="text-base text-center  text-black dark:text-white">
              SAP Certified Development Associate - SAP Fiori Application Developer 2
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Link href="https://www.credly.com/badges/d58027f8-2b25-4cde-b171-441a21e730a6/public_url">
              <Image
                src="/images/meta-front-end-developer-certificate.png"
                alt="Meta Front-End Developer Certificate"
                width={150}
                height={150}
                priority={true}
              />
            </Link>
            <p className="text-base text-center text-black dark:text-white">Meta Front-End Developer Certificate</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center py-12 sm:py-12 gap-10 border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h2 className="text-center text-lg font-semibold leading-8 text-black dark:text-white">Enterprise Solutions</h2>
        <div className="w-full grid grid-cols-4 place-items-center gap-x-10 sm:grid-cols-4 text-6xl">
          <div className="flex flex-col items-center">
            <SiSap />
            <p className="text-base text-center text-black dark:text-white">SAP ERP</p>
          </div>
          <div className="flex flex-col items-center">
            <SiSap />
            <p className="text-base text-center text-black dark:text-white">SAP S/4HANA</p>
          </div>
          <div className="flex flex-col items-center">
            <SiSap />
            <p className="text-base text-center text-black dark:text-white">SAP Fiori</p>
          </div>
          <div className="flex flex-col items-center">
            <SiSap />
            <p className="text-base text-center text-black dark:text-white">SAP PPM</p>
          </div>
          <div className="flex flex-col items-center">
            <SiSap />
            <p className="text-base text-center text-black dark:text-white">SAP PS</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center py-12 sm:py-12 gap-10  border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h2 className="text-center text-lg font-semibold leading-8 text-black dark:text-white">Programming Languages</h2>
        <div className="w-full grid grid-cols-2 place-items-center gap-x-10 gap-y-10 sm:grid-cols-4 text-6xl">
          <div className="flex flex-col items-center">
            <SiSap />
            <p className="text-base  text-black dark:text-white">ABAP</p>
          </div>
          <div className="flex flex-col items-center">
            <FaJava />
            <p className="text-base text-center  text-black dark:text-white">Java</p>
          </div>
          <div className="flex flex-col items-center">
            <SiPython />
            <p className="text-base text-center  text-black dark:text-white">Python</p>
          </div>
          <div className="flex flex-col items-center">
            <SiKotlin />
            <p className="text-base text-center  text-black dark:text-white">Kotlin</p>
          </div>
          <div className="flex flex-col items-center">
            <SiJavascript />
            <p className="text-base text-center  text-black dark:text-white">Javascript</p>
          </div>
          <div className="flex flex-col items-center">
            <SiTypescript />
            <p className="text-base text-center  text-black dark:text-white">Typescript</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center py-12 sm:py-12 gap-10  border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h2 className="text-center text-lg font-semibold leading-8 text-black dark:text-white">Front-End Technologies (Web Development)</h2>
        <div className="w-full grid grid-cols-2 place-items-center gap-x-10 gap-y-10 sm:grid-cols-3 text-6xl">
          <div className="flex flex-col items-center">
            <SiHtml5 />
            <p className="text-base text-center  text-black dark:text-white">HTML5</p>
          </div>
          <div className="flex flex-col items-center">
            <SiCss3 />
            <p className="text-base text-center  text-black dark:text-white">CSS3</p>
          </div>
          <div className="flex flex-col items-center">
            <SAPUI5Icon />
            <p className="text-base text-center  text-black dark:text-white">SAPUI5</p>
          </div>
          <div className="flex flex-col items-center">
            <SiTailwindcss />
            <p className="text-base text-center  text-black dark:text-white">TailwindCSS</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center py-12 sm:py-12 gap-10  border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h2 className="text-center text-lg font-semibold leading-8 text-black dark:text-white">JavaScript Frameworks and Libraries</h2>
        <div className="w-full grid grid-cols-2 place-items-center gap-x-10 gap-y-10 sm:grid-cols-2 text-6xl">
          <div className="flex flex-col items-center">
            <SiNextdotjs />
            <p className="text-base text-center  text-black dark:text-white">NextJS</p>
          </div>
          <div className="flex flex-col items-center">
            <SiReact />
            <p className="text-base text-center  text-black dark:text-white">React</p>
          </div>
          <div className="flex flex-col items-center">
            <SiNodedotjs />
            <p className="text-base text-center  text-black dark:text-white">NodeJS</p>
          </div>
          <div className="flex flex-col items-center">
            <SiExpress />
            <p className="text-base text-center  text-black dark:text-white">ExpressJS</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center py-12 sm:py-12 gap-10  border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h2 className="text-center text-lg font-semibold leading-8 text-black dark:text-white">Database Management System</h2>
        <div className="w-full grid grid-cols-2 place-items-center gap-x-10 gap-y-10 sm:grid-cols-4 text-6xl">
          <div className="flex flex-col items-center">
            <SiPostgresql />
            <p className="text-base text-center  text-black dark:text-white">PostgresSQL</p>
          </div>
          <div className="flex flex-col items-center">
            <SiPrisma />
            <p className="text-base text-center  text-black dark:text-white">Prisma</p>
          </div>
          <div className="flex flex-col items-center">
            <SiMysql />
            <p className="text-base text-center  text-black dark:text-white">MySQL</p>
          </div>
          <div className="flex flex-col items-center">
            <SiSqlite />
            <p className="text-base text-center  text-black dark:text-white">SQLite</p>
          </div>
          <div className="flex flex-col items-center">
            <SiRedis />
            <p className="text-base text-center  text-black dark:text-white">Redis</p>
          </div>
        </div>
      </div>
    </section>
  );
}
