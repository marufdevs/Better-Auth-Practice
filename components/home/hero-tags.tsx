import Link from "next/link";

const POPULAR_TAGS = [
  "Designer",
  "Developer",
  "Tester",
  "Writing",
  "Project Manager",
];

export function HeroTags() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/80">
      {POPULAR_TAGS.map((tag) => (
        <Link
          key={tag}
          href={`/jobs?q=${encodeURIComponent(tag)}`}
          className="underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          {tag}
        </Link>
      ))}
    </div>
  );
}
