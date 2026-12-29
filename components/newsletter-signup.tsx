"use client";

import { useState, type FormEvent } from "react";

export function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="mt-7 max-w-md">
      <h3 className="text-[10px] font-medium uppercase tracking-[1.5px] text-white">
        Newsletter
      </h3>
      <p className="mt-2 text-xs leading-5 text-white/55">
        A thoughtful note when the collection grows.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Your email address"
          className="min-h-11 min-w-0 flex-1 border border-white/25 bg-white/5 px-3 text-xs text-white outline-none placeholder:text-white/40 focus:border-[#d4b47b]"
        />
        <button
          type="submit"
          className="min-h-11 border border-l-0 border-white/25 px-4 text-[9px] font-semibold uppercase tracking-[1px] transition-colors hover:bg-white hover:text-[#171b17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b47b]"
        >
          Subscribe
        </button>
      </form>
      {submitted && (
        <p role="status" className="mt-3 text-xs leading-5 text-[#d4b47b]">
          Signup is coming soon. Your email was not submitted or saved.
        </p>
      )}
    </div>
  );
}
