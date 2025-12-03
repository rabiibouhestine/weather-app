import Image from "next/image";
import { weatherCodeToImg } from "@/lib/utils";

type HourlyForecastProps = {
  data: {
    time: Date[];
    temperature_2m: Float32Array<ArrayBufferLike> | null;
    weather_code: Float32Array<ArrayBufferLike> | null;
  };
};

export default function HourlyForecast({ data }: HourlyForecastProps) {
  const hours = Array.from({ length: 23 }, (_, i) => ({
    temperature: data.temperature_2m?.[i] ?? null,
    time: data.time[i],
    code: data.weather_code?.[i] ?? null,
  }));

  return (
    <div className="p-6 bg-neutral-800 rounded-3xl h-full overflow-y-auto">
      <h2 className="font-bold mb-6">Hourly forecast</h2>
      <div className="flex flex-col gap-3">
        {hours.map((hour, i) => (
          <div
            key={i}
            className="w-full rounded-lg bg-neutral-700 border border-neutral-600 p-3 flex items-center gap-3"
          >
            <Image
              src={weatherCodeToImg(hour.code)}
              alt="logo"
              width={40}
              height={40}
              className=""
            />
            <span className="font-bold">
              {hour.time.toLocaleString("en-US", {
                hour: "numeric",
                hour12: true,
              })}
            </span>
            <span className="ml-auto">
              {hour.temperature ? Math.round(hour.temperature) : "-"}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
