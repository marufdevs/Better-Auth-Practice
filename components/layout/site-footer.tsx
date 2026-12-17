import Link from "next/link";
import { Briefcase, Mail, MapPin, Phone } from "lucide-react";

const CANDIDATE_LINKS = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Browse Categories", href: "/categories" },
  { label: "Sign In", href: "/sign-in" },
  { label: "Sign Up", href: "/sign-up" },
];

const EMPLOYER_LINKS = [
  { label: "Post a Job", href: "/post-job" },
  { label: "Browse Candidates", href: "/candidates" },
  { label: "Employer Dashboard", href: "/employer" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
        {title}
      </h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-white"
            >
              <span className="grid size-8 place-items-center rounded-md bg-brand text-brand-foreground">
                <Briefcase className="size-4" aria-hidden />
              </span>
              Jobtex
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              A true performance-based job board connecting candidates with
              employers — no subscriptions, no user licences.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-brand" aria-hidden />
                <a
                  href="mailto:hello@jobtex.com"
                  className="transition-colors hover:text-brand"
                >
                  hello@jobtex.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-brand" aria-hidden />
                <a
                  href="tel:+15550123456"
                  className="transition-colors hover:text-brand"
                >
                  +1 (555) 012-3456
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-brand" aria-hidden />
                New York, NY
              </li>
            </ul>
          </div>

          <FooterColumn title="For Candidates" links={CANDIDATE_LINKS} />
          <FooterColumn title="For Employers" links={EMPLOYER_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jobtex. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-brand">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-brand">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
