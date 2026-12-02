"use client";

import { useRouter } from "next/navigation";

export default function Error() {
  const router = useRouter();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[var(--bg-canvas)] px-6 text-center text-[var(--text-primary)]">
      <div className="hero-radial-glow pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-md space-y-5">
        <div className="flex items-baseline justify-center gap-2 font-serif italic select-none leading-none">
          <span className="text-8xl font-bold text-[var(--border-strong)]">
            4
          </span>
          <span className="text-8xl font-bold gold-text">0</span>
          <span className="text-8xl font-bold text-[var(--border-strong)]">
            4
          </span>
        </div>

        <div className="mx-auto h-px w-16 bg-[var(--gold-solid)]" />

        <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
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
