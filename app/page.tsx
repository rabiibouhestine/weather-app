import Image from "next/image";
import Today from "@/components/Today";
import Stats from "@/components/Stats";
import Units from "@/components/Units";
import Search from "@/components/Search";
import DailyForecast from "@/components/DailyForecast";
import HourlyForecast from "@/components/HourlyForecast";

export default function Home() {
  return (
    <main className="min-h-screen max-w-7xl mx-auto px-8 py-10">
      <div className="flex items-center justify-between">
        <Image
          src="/assets/images/logo.svg"
          alt="logo"
          width={200}
          height={40}
          className=""
        />
        <Units />
      </div>
      <h1 className="my-10 text-center text-5xl font-extrabold">
        How&apos;s the sky looking today?
      </h1>
      <div className="my-14 mx-auto max-w-lg flex justify-center">
        <Search />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-8 gap-y-8">
        <div className="col-span-2 flex flex-col gap-8">
          <Today />
          <Stats />
          <DailyForecast />
        </div>
        <HourlyForecast />
      </div>
    </main>
  );
}
