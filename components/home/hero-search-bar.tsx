"use client";

import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LOCATIONS: Record<string, string> = {
  all: "All Location",
  remote: "Remote",
  "new-york": "New York, NY",
  "san-francisco": "San Francisco, CA",
  london: "London, UK",
};

export function HeroSearchBar() {
  return (
    <form
      action="/jobs"
      className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl shadow-neutral-950/20 sm:flex-row sm:items-center sm:gap-2 sm:rounded-xl sm:p-2"
    >
      <label htmlFor="hero-keyword" className="sr-only">
        Job title, keywords or company
      </label>
      <Input
        id="hero-keyword"
        name="q"
        type="search"
        placeholder="Job title, key words or company"
        className="h-11 border-0 bg-transparent px-4 text-sm text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:ring-0 md:text-sm"
      />

      <div aria-hidden className="hidden h-8 w-px bg-neutral-200 sm:block" />

      <Select name="location" defaultValue="all" items={LOCATIONS}>
        <SelectTrigger className="h-11 w-full justify-start gap-2 rounded-lg border-0 bg-transparent px-4 text-sm text-neutral-700 shadow-none focus-visible:ring-0 sm:w-56">
          <MapPin className="size-4 text-neutral-500" aria-hidden />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(LOCATIONS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        type="submit"
        className="h-11 rounded-lg bg-brand px-6 text-sm font-semibold text-brand-foreground hover:bg-brand/90"
      >
        Find Jobs
      </Button>
    </form>
  );
}
