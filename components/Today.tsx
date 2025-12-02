import Image from "next/image";

export default function Today() {
  return (
    <div className="rounded-3xl bg-today w-full flex flex-col md:flex-row items-center justify-between px-8 py-20">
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
        <span className="text-6xl md:text-8xl font-bold">20°</span>
      </div>
    </div>
  );
}
