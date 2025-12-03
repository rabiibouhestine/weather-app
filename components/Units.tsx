"use client";

import { useSearchParams, usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Settings, ChevronDown } from "lucide-react";

export default function Units() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [temperatureUnit, settemperatureUnit] = useState(
    searchParams.get("temperatureUnit")?.toString() ?? "celsius"
  );
  const [windUnit, setwindUnit] = useState(
    searchParams.get("windUnit")?.toString() ?? "kmh"
  );
  const [precipitationUnit, setprecipitationUnit] = useState(
    searchParams.get("precipitationUnit")?.toString() ?? "mm"
  );

  const handletemperatureUnit = (value: string) => {
    settemperatureUnit(value);

    const params = new URLSearchParams(searchParams);
    params.set("temperatureUnit", value);

    router.replace(`${pathname}?${params.toString()}`);
  };

  const handlewindUnit = (value: string) => {
    setwindUnit(value);

    const params = new URLSearchParams(searchParams);
    params.set("windUnit", value);

    router.replace(`${pathname}?${params.toString()}`);
  };

  const handleprecipitationUnit = (value: string) => {
    setprecipitationUnit(value);

    const params = new URLSearchParams(searchParams);
    params.set("precipitationUnit", value);

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Settings className="w-4 h-4" />
          <span>Units</span>
          <ChevronDown className="w-4 h-4 ml-auto" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>temperatureUnit</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={temperatureUnit}
          onValueChange={handletemperatureUnit}
        >
          <DropdownMenuRadioItem value="celsius">
            Celcius (°C)
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="fahrenheit">
            Farenheit (°F)
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>windUnit Speed</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={windUnit} onValueChange={handlewindUnit}>
          <DropdownMenuRadioItem value="kmh">kmh</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="mph">mph</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>precipitationUnit</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={precipitationUnit}
          onValueChange={handleprecipitationUnit}
        >
          <DropdownMenuRadioItem value="mm">
            Millimeters (mm)
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="inch">
            Inches (inch)
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
