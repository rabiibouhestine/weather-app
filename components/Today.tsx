import Image from "next/image";
import { weatherCodeToImg } from "@/lib/utils";

type TodayProps = {
  location: string;
  date: Date;
  temperature: number;
  code: number;
};

export default function Today({
  location,
  date,
  temperature,
  code,
}: TodayProps) {
  const date_formatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="rounded-3xl bg-today h-full w-full flex flex-col md:flex-row items-center justify-between px-8 py-20">
      <div className="flex flex-col text-center md:text-left">
        <span className="text-2xl font-semibold">{location}</span>
        <span className="">{date_formatted}</span>
      </div>
      <div className="flex items-center">
        <Image
          src={weatherCodeToImg(code)}
          alt="logo"
          width={140}
          height={140}
          className=""
        />
        <span className="text-6xl md:text-8xl font-bold">
          {Math.round(temperature)}°
        </span>
      </div>
    </div>
  );
}
