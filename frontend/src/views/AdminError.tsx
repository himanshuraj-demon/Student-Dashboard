"use client";

import { useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";

export default function AdminError() {
  const router = useRouter();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center text-[var(--text-primary)]">
      <div className="hero-radial-glow pointer-events-none absolute inset-0" />
      <div className="relative z-10 max-w-md space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]">
          <ShieldAlert size={26} />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">
          Admin <span className="font-serif italic font-normal gold-text">Only</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          This area is restricted to SmartOS administrators. Head back to your
          workspace to continue.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="gold-btn rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
          >
            Go Home
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
