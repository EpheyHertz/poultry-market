import Image from 'next/image';

export default function HeroPoster() {
  return (
    <div
      className="pm-hero-poster absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute right-0 top-[8%] h-[82%] w-[62%] opacity-40 mix-blend-multiply">
        <Image
          src="/images/chick.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 60vw, 42vw"
          className="object-contain object-right-bottom"
        />
      </div>
      <div className="absolute right-[8%] top-[15%] h-[min(60vw,30rem)] w-[min(60vw,30rem)] rounded-full bg-white/40 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#dbeed4]/70 to-transparent" />
    </div>
  );
}
