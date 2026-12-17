"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SignUpData = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

const EMPTY_FORM: SignUpData = {
  name: "",
  email: "",
  phone: "",
  password: "",
};

export function SignUpForm() {
  const [form, setForm] = useState<SignUpData>(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log("Sign up data:", form);

    // Clear the form after submitting (temporary until the API call is wired up).
    setForm(EMPTY_FORM);
    setShowPassword(false);
  }

  const iconClass = "pointer-events-none size-4 text-neutral-400";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="name"
          className="text-sm font-medium text-neutral-700"
        >
          Full name
        </label>
        <div className="relative mt-2">
          <User className={`absolute top-1/2 left-3.5 -translate-y-1/2 ${iconClass}`} aria-hidden />
          <Input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            className="h-11 rounded-lg border-neutral-300 bg-white pr-4 pl-10 text-base text-neutral-900 placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="text-sm font-medium text-neutral-700"
        >
          Email address
        </label>
        <div className="relative mt-2">
          <Mail className={`absolute top-1/2 left-3.5 -translate-y-1/2 ${iconClass}`} aria-hidden />
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
            className="h-11 rounded-lg border-neutral-300 bg-white pr-4 pl-10 text-base text-neutral-900 placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="phone"
          className="text-sm font-medium text-neutral-700"
        >
          Phone number
        </label>
        <div className="relative mt-2">
          <Phone className={`absolute top-1/2 left-3.5 -translate-y-1/2 ${iconClass}`} aria-hidden />
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="+1 (555) 012-3456"
            value={form.phone}
            onChange={handleChange}
            className="h-11 rounded-lg border-neutral-300 bg-white pr-4 pl-10 text-base text-neutral-900 placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="text-sm font-medium text-neutral-700"
        >
          Password
        </label>
        <div className="relative mt-2">
          <Lock className={`absolute top-1/2 left-3.5 -translate-y-1/2 ${iconClass}`} aria-hidden />
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            className="h-11 rounded-lg border-neutral-300 bg-white pr-11 pl-10 text-base text-neutral-900 placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-brand/20 md:text-sm"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            {showPassword ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <Button
        type="submit"
        className="h-11 w-full rounded-lg bg-brand text-sm font-semibold text-brand-foreground hover:bg-brand/90"
      >
        Sign Up
      </Button>
    </form>
  );
}
