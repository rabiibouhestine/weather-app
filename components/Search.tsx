"use client";

import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { SearchIcon } from "lucide-react";

type GeoResult = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;

  admin1_id?: number;
  admin2_id?: number;
  admin3_id?: number;
  admin4_id?: number;

  timezone: string;
  population: number;
  postcodes: string[];

  country_id: number;
  country: string;

  admin1?: string;
  admin2?: string;
  admin3?: string;
  admin4?: string;
};

export default function Search() {
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<GeoResult[]>([]);
  const [loading, setLoading] = useState(false);

  const showDropdown = searchResults.length > 0;

  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const debouncedSearch = useDebouncedCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query
        )}&count=6&language=en&format=json`
      );
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

      const data = await res.json();

      setSearchResults(data.results ?? []);
    } catch (err) {
      console.error("Error searching location:", err);
    } finally {
      setLoading(false);
    }
  }, 300);

  const handleSearch = (value: string) => {
    setSearch(value);
    debouncedSearch(value);
  };

  const handleplaceClick = (place: GeoResult) => {
    setSearch("");
    setSearchResults([]);

    const params = new URLSearchParams(searchParams);

    params.set("name", place.name);
    params.set("country", place.country);
    params.set("lat", place.latitude.toString());
    params.set("long", place.longitude.toString());

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="relative w-full">
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="Search for a place..."
          className="pl-10"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <SearchIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-input peer-focus:text-ring" />

        {loading && (
          <p className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            Searching...
          </p>
        )}
      </div>
      {showDropdown && (
        <div className="absolute top-10 w-full bg-card border rounded-md max-h-60 overflow-y-auto">
          {searchResults.map((place) => (
            <div
              key={place.id}
              className="flex items-center gap-4 px-4 py-2 hover:bg-muted-foreground/20 hover:cursor-pointer"
              onClick={() => handleplaceClick(place)}
            >
              <Image
                className="w-10 rounded-sm"
                src={`https://open-meteo.com/images/country-flags/${place.country_code.toLowerCase()}.svg`}
                alt={place.country ?? "flag"}
                width={90}
                height={128}
              />
              <div className="flex flex-col gap-1">
                <span className="font-bold">{place.name}</span>
                <span className="text-muted-foreground">{`${place.admin1}, ${place.country}`}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
