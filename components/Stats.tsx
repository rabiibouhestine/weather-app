type StatsProps = {
  apparent: number;
  humidity: number;
  wind: number;
  precepitation: number;
};

export default function Stats({
  apparent,
  humidity,
  wind,
  precepitation,
}: StatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Feels Like</span>
        <span className="text-3xl">{Math.round(apparent)}°</span>
      </div>
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Humidity</span>
        <span className="text-3xl">{Math.round(humidity)}%</span>
      </div>
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Wind</span>
        <span className="text-3xl">{Math.round(wind)} km/h</span>
      </div>
      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 flex flex-col gap-4 p-4">
        <span>Precipitation</span>
        <span className="text-3xl">{Math.round(precepitation)} mm</span>
      </div>
    </div>
  );
}
