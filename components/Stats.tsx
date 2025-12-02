export default function Stats() {
  return (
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
  );
}
