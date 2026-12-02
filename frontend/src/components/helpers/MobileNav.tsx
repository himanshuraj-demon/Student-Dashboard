"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "../../../constants";
import { useState, useEffect } from "react";
import { Plus, User as UserIcon } from "lucide-react";
import { ThemeToggle } from "../../context/ThemeToggle";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    let lastScrollTop = 0;
    const handleScroll = (event: Event) => {
      const target = event.target as HTMLElement;
      if (!target || typeof target.scrollTop !== "number") return;

      const currentScrollTop = target.scrollTop;
      if (Math.abs(currentScrollTop - lastScrollTop) < 10) return;

      if (currentScrollTop > lastScrollTop && currentScrollTop > 50) {
        setVisible(false);
        setOpen(false);
      } else {
        setVisible(true);
      }
      lastScrollTop = currentScrollTop;
    };

    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  const NavItem = ({ link }: { link: (typeof links)[0] }) => {
    const isActive = pathname === link.path;
    return (
      <Link
        href={link.path}
        className="flex flex-1 flex-col items-center justify-center py-1 px-1 cursor-pointer"
      >
        <span
          className={`flex h-7 w-11 items-center justify-center rounded-full transition-all duration-200 ${
            isActive
              ? "bg-[var(--gold-soft)] text-[var(--gold-solid)] border border-[var(--gold-border)]"
              : "text-[var(--text-muted)]"
          }`}
        >
          {link.icon}
        </span>
        <span
          className={`mt-0.5 text-[9px] tracking-wide text-center ${
            isActive
              ? "font-semibold text-[var(--text-primary)]"
              : "font-medium text-[var(--text-muted)]"
          }`}
        >
          {link.name}
        </span>
      </Link>
    );
  };

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-xl px-2 md:hidden transition-all duration-300 ${
        !visible
          ? "translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      {links.slice(0, 2).map((link) => (
        <NavItem key={link.path} link={link} />
      ))}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)] transition-transform duration-200 cursor-pointer ${
          open ? "rotate-45 scale-95" : ""
        }`}
        aria-label="More options"
      >
        <Plus size={20} />
      </button>

      {links.slice(2, 4).map((link) => (
        <NavItem key={link.path} link={link} />
      ))}

      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <div className="fixed bottom-20 left-3 right-3 z-50 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-2xl">
            <div className="mb-2 flex items-center justify-between border-b border-[var(--border-subtle)] px-2 pb-2">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                All Modules
              </span>
              <ThemeToggle compact />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {links.slice(4).map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl p-2.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--gold-soft)] text-[var(--text-primary)] border border-[var(--gold-border)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                    }`}
                  >
                    <span className={isActive ? "text-[var(--gold-solid)]" : ""}>
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                  </Link>
                );
              })}
              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl p-2.5 text-xs font-medium transition-colors ${
                  pathname === "/profile"
                    ? "bg-[var(--gold-soft)] text-[var(--text-primary)] border border-[var(--gold-border)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                }`}
              >
                <UserIcon size={18} />
                <span>Profile</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
