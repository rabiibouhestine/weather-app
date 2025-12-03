import Image from "next/image";
import Today from "@/components/Today";
import Stats from "@/components/Stats";
import Units from "@/components/Units";
import Search from "@/components/Search";
import DailyForecast from "@/components/DailyForecast";
import HourlyForecast from "@/components/HourlyForecast";
import { getWeather } from "@/lib/openmeteo";

export default async function Home(props: {
  searchParams?: Promise<{
    temperatureUnit?: string;
    windUnit?: string;
    precipitationUnit?: string;
    name?: string;
    country?: string;
    lat?: string;
    long?: string;
  }>;
}) {
  const params = await props.searchParams;

  let name;
  let country;
  let lat;
  let long;

  if (params?.country && params?.name && params?.lat && params?.long) {
    name = params?.name;
    country = params?.country;
    lat = Number(params?.lat);
    long = Number(params?.long);
  } else {
    try {
      const response = await fetch("https://ipwho.is/");
      const data = await response.json();

      name = data.city;
      country = data.country;
      lat = data.latitude;
      long = data.longitude;
    } catch (error) {
      console.error("Could not detect country from IP:", error);
    }
  }

  const weather = await getWeather({
    lat: lat,
    long: long,
    temperature_unit: params?.temperatureUnit,
    wind_speed_unit: params?.windUnit,
    precipitation_unit: params?.precipitationUnit,
  });

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-8 py-10">
      <div className="flex items-center justify-between">
        <Image
          src="/assets/images/logo.svg"
          alt="logo"
          width={200}
          height={40}
          className="h-10 w-auto"
        />
        <Units />
      </div>
      <h1 className="my-10 text-center text-5xl font-extrabold">
        How&apos;s the sky looking today?
      </h1>
      <div className="my-14 mx-auto max-w-lg flex justify-center">
        <Search />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-8 gap-y-8 lg:h-166">
        <div className="col-span-2 flex flex-col gap-8">
          <Today
            location={`${name}, ${country}`}
            temperature={weather.current.temperature_2m}
            date={weather.current.time}
            code={weather.current.weather_code}
          />
          <Stats
            apparent={weather.current.apparent_temperature}
            humidity={weather.current.relative_humidity_2m}
            wind={weather.current.wind_speed_10m}
            precepitation={weather.current.precipitation}
          />
          <DailyForecast data={weather.daily} />
        </div>
        <HourlyForecast data={weather.hourly} />
      </div>
    </main>
  );
}
