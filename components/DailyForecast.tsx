import Image from "next/image";

export default function DailyForecast() {
  return (
    <div>
      <h2 className="font-bold mb-3">Daily forecast</h2>
      <div className="grid grid-cols-3 md:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4"
          >
            <span>Tue</span>
            <Image
              src="/assets/images/icon-sunny.webp"
              alt="logo"
              width={70}
              height={70}
              className=""
            />
            <div className="flex items-center justify-between w-full">
              <span>18°</span>
              <span>18°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
