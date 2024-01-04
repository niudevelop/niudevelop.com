import { getSortedProjectData } from "@/lib/projects";
import ProjectListItem from "./ProjectListItem";
import { useTranslations } from "next-intl";
type Props = {
  locale: string;
};

export default function Projects({ locale }: Props) {
  const projects = getSortedProjectData(locale);
  const t = useTranslations("Main");
  return (
    <section id="projects" className="p-6 my-12 scroll-mt-20 widescreen:section-min-height tallscreen:section-min-height">
      <h2 className="text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white">{t("projects")}</h2>
      <ul className="list-none mx-auto my-12 grid grid-cols-2  items-center gap-8 ">
        {projects.map((project) => (
          <ProjectListItem key={project.id} project={project} locale={locale} />
        ))}
      </ul>
    </section>
  );
}
// flex flex-col
