import getFormattedDate from "@/lib/getFormattedDate";
import { getProjectData, getSortedProjectData } from "@/lib/projects";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { unstable_setRequestLocale } from "next-intl/server";
import { unstable_useCacheRefresh } from "react";

type Params = {
  params: {
    projectId: string;
    locale: string;
  };
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { projectId, locale } = params;
  // unstable_setRequestLocale(locale);
  const projects = getSortedProjectData(locale);

  if (!projects.find((project) => project.id === projectId)) {
    return {
      title: "Project not found",
    };
  }
  const projectData = await getProjectData(projectId, locale);
  return {
    title: projectId,
    description: projectData.description,
    keywords: projectData.keywords,
  };
}

export default async function Project({ params }: Params) {
  const { projectId, locale } = params;
  unstable_setRequestLocale(locale);
  const projects = getSortedProjectData(locale);

  if (!projects.find((project) => project.id === projectId)) notFound();
  const projectData = await getProjectData(projectId, locale);
  // const options: Intl.DateTimeFormatOptions = {
  //   year: "numeric",
  //   month: "long",
  // };
  // const startDate = getFormattedDate(projectData.startDate, options);
  // const endDate = projectData.endDate === "ongoing" ? "ongoing" : getFormattedDate(projectData.endDate, options);
  return (
    <main className="px-6 py-6 prose prose-xl prose-slate dark:prose-invert mx-auto">
      <h1 className="text-3xl mt-4 mb-0">{projectData.title}</h1>
      {/* <p className="mt-0">
        {startDate} - {endDate}
      </p> */}
      <article>
        <section className="break-words" dangerouslySetInnerHTML={{ __html: projectData.contentHtml }} />
        <p>
          <Link href="/#projects">← Back to home</Link>
        </p>
      </article>
    </main>
  );
}

export function generateStaticParams({ params: { locale } }: Params) {
  // unstable_setRequestLocale(locale);
  const projects = getSortedProjectData(locale);
  return projects.map((project) => ({
    params: {
      projectId: project.id,
      locale: locale,
    },
  }));
}
