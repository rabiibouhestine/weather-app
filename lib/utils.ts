import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function weatherCodeToImg(code: number | null) {
  if (code === null) return "/assets/images/icon-error.svg";

  let image = "";

  if (code === 0) image = "sunny";
  if ([1, 2, 3].includes(code)) image = "partly-cloudy";
  if ([45, 48].includes(code)) image = "fog";
  if ([51, 53, 55, 56, 57].includes(code)) image = "drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) image = "rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) image = "snow";
  if ([95, 96, 99].includes(code)) image = "storm";

  return "/assets/images/icon-" + image + ".webp";
}
