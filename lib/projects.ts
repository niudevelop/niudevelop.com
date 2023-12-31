import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export function getSortedProjectData(locale?: string) {
  const projectDirectory = path.join(process.cwd(), `projects/${locale}`);
  const filesNames = fs.readdirSync(projectDirectory);
  const allPostsData = filesNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, "");

    // Read markdown file as string
    const fullPath = path.join(projectDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");

    // Use gray-matter to parse the projects metadata section
    const matterResult = matter(fileContents);

    const project: Project = {
      id,
      title: matterResult.data.title,
      description: matterResult.data.description,
      keywords: matterResult.data.keywords,
      startDate: matterResult.data.startDate,
      endDate: matterResult.data.endDate,
      status: matterResult.data.status,
    };
    // Combine the data with the id
    return project;
  });
  return allPostsData.sort((a, b) => {
    if (a.startDate < b.startDate) {
      return 1;
    }
    return -1;
  });
}

export async function getProjectData(id: string, locale?: string) {
  const projectDirectory = path.join(process.cwd(), `projects/${locale}`);
  const fullPath = path.join(projectDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);

  const processedContent = await remark().use(html).process(matterResult.content);

  const contentHtml = processedContent.toString();
  const projectWithHtml: Project & { contentHtml: string } = {
    id,
    title: matterResult.data.title,
    description: matterResult.data.description,
    keywords: matterResult.data.keywords,
    startDate: matterResult.data.startDate,
    endDate: matterResult.data.endDate,
    status: matterResult.data.status,
    contentHtml: contentHtml,
  };
  return projectWithHtml;
}
