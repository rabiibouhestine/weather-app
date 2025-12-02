import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function HourlyForecast() {
  return (
    <div className="p-6 bg-neutral-800 rounded-3xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold">Hourly forecast</h2>
        <Select defaultValue="tuesday">
          <SelectTrigger className="w-30">
            <SelectValue placeholder="Select a day" />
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
      <div className="flex flex-col gap-3 h-130 overflow-y-auto">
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
  );
}
