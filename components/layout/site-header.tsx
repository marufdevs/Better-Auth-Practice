"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Menu, X } from "lucide-react";
import { cn } from "cn";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Jobs", href: "/jobs" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold tracking-tight"
          >
            <span className="grid size-8 place-items-center rounded-md bg-brand text-brand-foreground">
              <Briefcase className="size-4" aria-hidden />
            </span>
            Jobtex
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand",
                  isActive(link.href) ? "text-brand" : "text-white/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="hidden rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:inline-flex"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="hidden rounded-lg border border-white/70 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white hover:text-neutral-900 sm:inline-flex"
          >
            Sign Up
          </Link>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-lg border border-white/40 transition-colors hover:bg-white/10 md:hidden"
          >
            {isMenuOpen ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="mx-4 rounded-xl bg-neutral-950/95 p-4 shadow-xl backdrop-blur md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10",
                  isActive(link.href) ? "text-brand" : "text-white/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 sm:hidden">
            <Link
              href="/sign-in"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg border border-white/70 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-white hover:text-neutral-900"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
