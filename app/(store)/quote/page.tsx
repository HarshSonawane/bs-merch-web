"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function QuotePage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">
        Get a quote
      </h1>
      <p className="mt-2 text-sm text-muted">
        Tell us about your team kit or bulk order. We will respond with pricing
        and timelines.
      </p>

      {sent ? (
        <div className="mt-10 rounded-2xl border border-neutral-200 bg-surface/50 p-6">
          <p className="font-semibold text-ink">Request received</p>
          <p className="mt-1 text-sm text-muted">
            Thanks — this is a demo stub. Your details stay in this session only.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
          <Input label="Company / team" name="company" required />
          <Input label="Work email" name="email" type="email" required />
          <Input label="Phone" name="phone" type="tel" />
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">What do you need?</span>
            <textarea
              name="details"
              required
              rows={4}
              className="rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent/40"
              placeholder="Quantities, products, deadline…"
            />
          </label>
          <Button type="submit" variant="accent" className="rounded-xl">
            Submit request
          </Button>
        </form>
      )}
    </main>
  );
}
