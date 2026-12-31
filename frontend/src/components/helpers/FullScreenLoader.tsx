"use client";

import Image from "next/image";
const FullScreenLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[var(--gold-border)] animate-ping opacity-30" />
        <div className="absolute inset-2 rounded-full border border-[var(--border-subtle)]" />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--gold-border)] bg-[var(--bg-surface)] shadow-[0_0_24px_var(--gold-glow)]">
        <Image src={"/iconimage.svg"} alt="logo" height={65} width={65}/>
          
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[var(--text-muted)]">
        Loading SmartOS
      </div>
    </div>
  );
};

export default FullScreenLoader;
