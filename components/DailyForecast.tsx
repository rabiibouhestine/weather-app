import Image from "next/image";
import { weatherCodeToImg } from "@/lib/utils";

type DailyForecastProps = {
  data: {
    time: Date[];
    temperature_2m_max: Float32Array<ArrayBufferLike> | null;
    temperature_2m_min: Float32Array<ArrayBufferLike> | null;
    weather_code: Float32Array<ArrayBufferLike> | null;
  };
};

export default function DailyForecast({ data }: DailyForecastProps) {
  const days = Array.from({ length: 7 }, (_, i) => ({
    max: data.temperature_2m_max?.[i] ?? null,
    min: data.temperature_2m_min?.[i] ?? null,
    time: data.time[i],
    code: data.weather_code?.[i] ?? null,
  }));

  return (
    <div>
      <h2 className="font-bold mb-3">Daily forecast</h2>
      <div className="grid grid-cols-3 md:grid-cols-7 gap-3">
        {days.map((day, i) => (
          <div
            key={i}
            className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center"
          >
            <span>
              {day.time.toLocaleDateString("en-US", { weekday: "short" })}
            </span>
            <Image
              src={weatherCodeToImg(day.code)}
              alt="weather icon"
              width={70}
              height={70}
            />
            <div className="flex items-center justify-between w-full">
              <span>{day.max ? Math.round(day.max) : "-"}°</span>
              <span>{day.min ? Math.round(day.min) : "-"}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
