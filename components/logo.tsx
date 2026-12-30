import Image from "next/image";

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Image src="/logo.webp" alt="" width={40} height={40} className="size-9 object-contain transition-transform duration-500 group-hover:scale-105 lg:size-10" />
      <span className="flex flex-col leading-[1.1] font-black tracking-tighter whitespace-nowrap uppercase">
        <span className="text-base text-white lg:text-lg">Altigo</span>
        <span className="text-[11px] text-brand lg:text-xs">Himalayan Treks</span>
      </span>
    </span>
  );
}
