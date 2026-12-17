import type { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Sign Up | Jobtex",
  description: "Create a Jobtex account and find the job that fits your life.",
};

export default function SignUpPage() {
  return (
    <>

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

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-2xl bg-white p-6 text-neutral-900 shadow-2xl shadow-neutral-950/40 sm:p-8">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-neutral-500">
                Join Jobtex and find the job that fits your life.
              </p>

              <SignUpForm />
            </div>

            <p className="mt-6 text-center text-sm text-white/70">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-medium text-brand hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </main>

    </>
  );
}
