import Image from "next/image";
import { HeroSearchBar } from "@/components/home/hero-search-bar";
import { HeroTags } from "@/components/home/hero-tags";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt="Woman working on a laptop while sitting on a sofa at home"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-[65%_35%]"
      />

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-neutral-950/95 via-neutral-950/70 to-neutral-950/30 sm:bg-linear-to-r sm:from-neutral-950/90 sm:via-neutral-900/70 sm:to-neutral-900/20"
      />

      <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Find The Job That
            <br />
            Fits Your Life
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80">
            Resume-Library is a true performance-based job board. Enjoy custom
            hiring products and access to up to 10,000 new resume registrations
            daily, with no subscriptions or user licences.
          </p>

          <HeroSearchBar />
          <HeroTags />
        </div>
      </div>
    </section>
  );
}
