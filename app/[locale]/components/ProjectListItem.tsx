import getFormattedDate from "@/lib/getFormattedDate";
import Image from "next/image";
// import Link from "next/link";
import { Link } from "../../../navigation";
type Props = {
  project: Project;
};

export default function ProjectListItem({ project }: Props) {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
  };
  const startDate = getFormattedDate(project.startDate, options);
  const endDate = project.endDate === "ongoing" ? "ongoing" : getFormattedDate(project.endDate, options);

  return (
    <li className="items-center">
      {/* <Image className="w-1/2" src="/images/rocketman.png" alt="Explorer" width={200} height={200} priority={true} /> */}
      {/* <img src="./img/rocketman.png" alt="Explorer" className="w-1/2" /> */}

      <div className="h-40 md:h-52 border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full">
        <h3 className="font-semibold text-sm sm:text-md md:text-lg mb-1">
          <Link className="underline hover:opacity-90" href={{ pathname: "/projects/[projectId]", params: { projectId: project.id } }}>
            {project.title}
          </Link>
        </h3>
        <p className="hidden leading-tight text-sm sm:block sm:text-md md:text-lg text-justify w-full">
          {startDate} - {endDate}
        </p>
      </div>
      {/* <h3 className="text-2xl md:text-3xl text-center text-slate-900 dark:text-white">
        <Link className="underline hover:opacity-90" href={`/projects/${project.id}`}>
          {project.title}
        </Link>
      </h3>
      <p className="hidden sm:block text-2xl md:text-3xl text-center mt-2 text-slate-500 dark:text-slate-400">
        {startDate} - {endDate}
      </p>
      <p className="hidden sm:block text-2xl md:text-3xl text-center mt-2 text-slate-500 dark:text-slate-400">{project.status}</p> */}
      {/* <p className="sm:hidden text-2xl text-center mt-2 text-slate-500 dark:text-slate-400">{Affordable Exploration}</p> */}
    </li>
  );
}
