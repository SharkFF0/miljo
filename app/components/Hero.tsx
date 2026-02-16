import Link from "next/link";
import Image from "next/image";

type HeroProps = {
  title: string;
  subtitle: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  backgroundImage?: string;
};

export default function Hero({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  backgroundImage,
}: HeroProps) {
  return (
    <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">
      
      {/* Background Image */}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          className="object-cover"
        />
      )}

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{title}</h1>
        <p className="text-lg md:text-xl mb-8">{subtitle}</p>

        <div className="flex gap-4 justify-center">
          {primaryCta && (
            <Link
              href={primaryCta.href}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              {primaryCta.label}
            </Link>
          )}

          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="bg-white/90 hover:bg-white text-green-900 px-6 py-3 rounded-xl font-semibold transition"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
