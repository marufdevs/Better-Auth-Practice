import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { HeroTags } from "@/components/home/hero-tags";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found | Jobtex",
  description:
    "The page you are looking for does not exist or has been moved.",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-neutral-950 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at center, black 25%, transparent 75%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 size-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-3xl px-4 pt-28 pb-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.3em] text-brand uppercase sm:text-sm">
            Error 404
          </p>

          <p className="mt-4 text-7xl font-bold tracking-tight sm:text-8xl lg:text-9xl">
            4<span className="text-brand">0</span>4
          </p>

          <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Oops! This page took a day off.
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            The page you are looking for doesn&apos;t exist or has been moved.
            Head back home or explore open jobs instead.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className={buttonVariants({
                className:
                  "h-11 w-full rounded-lg bg-brand px-6 text-sm font-semibold text-brand-foreground hover:bg-brand/90 sm:w-auto",
              })}
            >
              <Home className="size-4" aria-hidden />
              Back to Home
            </Link>
            <Link
              href="/jobs"
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-11 w-full rounded-lg border-white/40 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white sm:w-auto",
              })}
            >
              <Compass className="size-4" aria-hidden />
              Browse Jobs
            </Link>
          </div>

          <div className="mt-10 flex flex-col items-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
              Or browse by category
            </p>
            <HeroTags />
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
