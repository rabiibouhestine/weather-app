"use client";

import { useSearchParams } from "next/navigation";

type StatsProps = {
  apparent: number;
  humidity: number;
  wind: number;
  precepitation: number;
};

export default function Stats({
  apparent,
  humidity,
  wind,
  precepitation,
}: StatsProps) {
  const searchParams = useSearchParams();

  const windUnit = searchParams.get("windUnit")?.toString() ?? "km/h";
  const precipitationUnit =
    searchParams.get("precipitationUnit")?.toString() ?? "mm";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Feels Like</span>
        <span className="text-3xl">{Math.round(apparent)}°</span>
      </div>
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Humidity</span>
        <span className="text-3xl">{Math.round(humidity)}%</span>
      </div>
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Wind</span>
        <span className="text-3xl">
          {Math.round(wind)} {windUnit}
        </span>
      </div>
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Precipitation</span>
        <span className="text-3xl">
          {Math.round(precepitation)} {precipitationUnit}
        </span>
      </div>
    </div>
  );
}
