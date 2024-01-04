import getFormattedDate from "@/lib/getFormattedDate";
import Image from "next/image";
// import Link from "next/link";
import { Link } from "../../../navigation";
type Props = {
  project: Project;
  locale: string;
};

export default function ProjectListItem({ project, locale }: Props) {
  let options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
  };
  // console.log(project.id);
  // console.log("Start: ", project.startDate);
  // console.log("End: ", project.endDate);
  const startDateLong = getFormattedDate(project.startDate, options);
  const endDateLong = project.endDate === "ongoing" ? "ongoing" : getFormattedDate(project.endDate, options, locale);
  options = { month: "2-digit", year: "2-digit" };
  const startDateShort = getFormattedDate(project.startDate, options, locale);
  const endDateShort = project.endDate === "ongoing" ? "ongoing" : getFormattedDate(project.endDate, options, locale);

  return (
    <li className="items-center">
      {/* <Image className="w-1/2" src="/images/rocketman.png" alt="Explorer" width={200} height={200} priority={true} /> */}
      {/* <img src="./img/rocketman.png" alt="Explorer" className="w-1/2" /> */}

      <div className="h-40 md:h-52 border border-solid border-slate-900 dark:border-gray-100 dark:bg-black bg-white col-start-4 col-end-12 p-4 rounded-xl my-4 mr-auto w-full shadow-lg">
        <h3 className="font-semibold text-sm sm:text-md md:text-lg mb-1 break-words">
          <Link className="underline hover:opacity-90 " href={{ pathname: "/projects/[projectId]", params: { projectId: project.id } }}>
            {project.title}
          </Link>
        </h3>
        <p className="hidden leading-tight text-sm sm:block sm:text-md md:text-lg text-justify w-full text-slate-500 dark:text-slate-400">
          {startDateLong} - {endDateLong}
        </p>
        <p className="leading-tight text-sm sm:hidden text-justify w-full text-slate-500 dark:text-slate-400">
          {startDateShort} - {endDateShort}
        </p>
      </div>
    </li>
  );
}
