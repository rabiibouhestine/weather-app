import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
        <Button variant="outline">Button</Button>
      </div>
      <h1 className="my-10 text-center text-5xl font-extrabold">
        How&apos;s the sky looking today?
      </h1>
      <div className="my-14 mx-auto max-w-xl flex items-center justify-center gap-4">
        <Input type="email" placeholder="Email" />
        <Button variant="outline">Button</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-8 gap-y-8">
        <div className="col-span-2 flex flex-col gap-8">
          <div className="rounded-3xl bg-today-large w-full flex flex-col md:flex-row items-center justify-between px-8 py-20">
            <div className="flex flex-col text-center md:text-left">
              <span className="text-2xl font-semibold">Berlin, Germany</span>
              <span className="">Tuesday, Aug 5, 2025</span>
            </div>
            <div className="flex items-center">
              <Image
                src="/assets/images/icon-sunny.webp"
                alt="logo"
                width={140}
                height={140}
                className=""
              />
              <span className="text-8xl font-bold">20°</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
              <span>Feels Like</span>
              <span className="text-3xl">18°</span>
            </div>
            <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
              <span>Humidity</span>
              <span className="text-3xl">18%</span>
            </div>
            <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
              <span>Wind</span>
              <span className="text-3xl">18 km/h</span>
            </div>
            <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
              <span>Precipitation</span>
              <span className="text-3xl">18 mm</span>
            </div>
          </div>
          <div>
            <h2 className="font-bold mb-3">Daily forecast</h2>
            <div className="grid grid-cols-3 md:grid-cols-7 gap-3">
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
              <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-4 flex flex-col items-center text-center gap-4">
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
            </div>
          </div>
        </div>
        <div className="p-6 bg-neutral-800 rounded-3xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold">Hourly forecast</h2>
            <Select defaultValue="tuesday">
              <SelectTrigger className="w-30">
                <SelectValue placeholder="Select a fruit" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="tuesday">Tuesday</SelectItem>
                  <SelectItem value="banana">Banana</SelectItem>
                  <SelectItem value="blueberry">Blueberry</SelectItem>
                  <SelectItem value="grapes">Grapes</SelectItem>
                  <SelectItem value="pineapple">Pineapple</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-3 lg:h-140 overflow-y-auto">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="w-full rounded-lg bg-neutral-700 border border-neutral-600 p-3 flex items-center gap-3"
              >
                <Image
                  src="/assets/images/icon-sunny.webp"
                  alt="logo"
                  width={40}
                  height={40}
                  className=""
                />
                <span className="font-bold">3 PM</span>
                <span className="ml-auto">20°</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
