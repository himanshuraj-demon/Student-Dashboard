"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ChevronDown,
  LayoutDashboard,
  BookOpen,
  Award,
  CalendarClock,
  Compass,
  NotebookPen,
  Code2,
  CalendarDays,
  ListChecks,
  PieChart,
  Menu,
  X,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

type MenuId = "workspace" | "tools" | "resources";
type MenuItem = { title: string; desc: string; href: string; Icon: LucideIcon };

const MENUS: { id: MenuId; label: string; items: MenuItem[] }[] = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      {
        title: "Academic Dashboard",
        desc: "Track CPI, credit progress, and degree completion at a glance.",
        href: "/dashboard",
        Icon: LayoutDashboard,
      },
      {
        title: "Courses & Catalog",
        desc: "Explore branch core courses, electives, and complete catalogs.",
        href: "/courses",
        Icon: BookOpen,
      },
      {
        title: "Minor Programs",
        desc: "Set your active minor and monitor your 20-credit syllabus.",
        href: "/minors",
        Icon: Award,
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      {
        title: "Timetable Generator",
        desc: "Pick slots, detect clashes automatically, export PNG or PDF.",
        href: "/timetable",
        Icon: CalendarClock,
      },
      {
        title: "Semester Planner",
        desc: "Browse 8-semester branch roadmaps and senior advice.",
        href: "/planner",
        Icon: Compass,
      },
      {
        title: "Notes & To-Dos",
        desc: "Cloud-synced study notes, tasks, and AI assistant.",
        href: "/work",
        Icon: NotebookPen,
      },
      {
        title: "Competitive Tracker",
        desc: "Live GitHub, Codeforces, LeetCode stats and upcoming battles.",
        href: "/competitive",
        Icon: Code2,
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        title: "Academic Calendar",
        desc: "Filterable semester dates, exams, registration, and recesses.",
        href: "/calender",
        Icon: CalendarDays,
      },
      {
        title: "Degree Requirements",
        desc: "Credit breakdowns, honours/minor norms, and mandatory baskets.",
        href: "/details",
        Icon: ListChecks,
      },
      {
        title: "Grade Analytics",
        desc: "Import portal results in seconds and view remaining courses.",
        href: "/analytics",
        Icon: PieChart,
      },
    ],
  },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-solid)]";

const IconBox = ({ Icon }: { Icon: LucideIcon }) => (
  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--gold-solid)]">
    <Icon size={16} />
  </span>
);

const ItemLink = ({
  item,
  onNavigate,
}: {
  item: MenuItem;
  onNavigate: () => void;
}) => (
  <Link
    href={item.href}
    onClick={onNavigate}
    className={`flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--bg-elevated)] ${focusRing}`}
  >
    <IconBox Icon={item.Icon} />
    <span className="min-w-0">
      <span className="block text-sm font-semibold text-[var(--text-primary)]">
        {item.title}
      </span>
      <span className="mt-0.5 block text-xs leading-snug text-[var(--text-muted)]">
        {item.desc}
      </span>
    </span>
  </Link>
);

const Nav = () => {
  const { user } = useAuth();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  // Scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on outside click / Escape
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeAll();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close when the route changes
  useEffect(() => {
    closeAll();
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMenu = activeMenu
    ? MENUS.find((m) => m.id === activeMenu)
    : undefined;

  return (
    <>
      {bannerVisible && (
        <div className="relative z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs sm:px-6">
            <p className="flex-1 text-center text-[var(--text-secondary)]">
              The conflict-free{" "}
              <Link
                href="/timetable"
                className="font-semibold text-[var(--text-primary)] underline-offset-2 hover:underline"
              >
                Timetable Generator
              </Link>{" "}
              and portal grade import are live.
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss announcement"
              className={`rounded-md p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] ${focusRing}`}
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <header ref={headerRef} className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <div
          className={`relative mx-auto border transition-all duration-300 ease-out ${
            scrolled
              ? "max-w-5xl rounded-full border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 shadow-[var(--shadow-floating)] backdrop-blur-xl"
              : "max-w-7xl rounded-full border-transparent bg-transparent"
          }`}
        >
          <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-2.5">
            <Link
              href="/"
              className={`shrink-0 flex justify-center items-center gap-2 rounded-md text-2xl font-bold tracking-tight text-[var(--text-primary)] ${focusRing}`}
            >
              <Image src={"/iconimage.svg"} alt="logo" height={35} width={35}/>
              Smart<span className="gold-text">OS</span>
            </Link>

            {/* Desktop nav */}
            <nav
              aria-label="Main"
              className="hidden items-center gap-1 md:flex"
              onMouseLeave={() => setActiveMenu(null)}
            >
              {MENUS.map(({ id, label }) => {
                const isOpen = activeMenu === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onMouseEnter={() => setActiveMenu(id)}
                    onFocus={() => setActiveMenu(id)}
                    onClick={() => setActiveMenu(isOpen ? null : id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${focusRing} ${
                      isOpen
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                );
              })}
              <a
                href="#contact"
                className={`rounded-full px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] ${focusRing}`}
              >
                FAQ
              </a>

              <AnimatePresence>
                {openMenu && (
                  <motion.div
                    key="popover"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                  >
                    <div className="w-[520px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-floating)]">
                      <div className="grid grid-cols-2">
                        {openMenu.items.map((item) => (
                          <ItemLink
                            key={item.href}
                            item={item}
                            onNavigate={closeAll}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            {/* Desktop actions */}
            <div className="hidden shrink-0 items-center gap-2 md:flex">
              {user ? (
                <Link
                  href="/dashboard"
                  className={`gold-btn inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-semibold ${focusRing}`}
                >
                  Dashboard <ArrowRight size={14} />
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={`rounded-full px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] ${focusRing}`}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    className={`gold-btn inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold ${focusRing}`}
                  >
                    Get started
                  </Link>
                </>
              )}
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] md:hidden ${focusRing}`}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {/* Mobile panel */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-menu"
                key="mobile"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-floating)] md:hidden"
              >
                <ul className="space-y-1">
                  {MENUS.map(({ id, label, items }) => {
                    const open = mobileSection === id;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setMobileSection(open ? null : id)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] ${focusRing}`}
                        >
                          {label}
                          <ChevronDown
                            size={16}
                            className={`text-[var(--text-muted)] transition-transform duration-200 ${
                              open ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pb-1">
                                {items.map((item) => (
                                  <ItemLink
                                    key={item.href}
                                    item={item}
                                    onNavigate={closeAll}
                                  />
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                  <li>
                    <a
                      href="#contact"
                      onClick={closeAll}
                      className={`block rounded-xl px-3 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] ${focusRing}`}
                    >
                      FAQ
                    </a>
                  </li>
                </ul>

                <div className="mt-2 flex gap-2 border-t border-[var(--border-subtle)] pt-3">
                  {user ? (
                    <Link
                      href="/dashboard"
                      className="gold-btn flex h-11 flex-1 items-center justify-center rounded-xl text-sm font-semibold"
                    >
                      Open dashboard
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="flex h-11 flex-1 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--text-primary)]"
                      >
                        Log in
                      </Link>
                      <Link
                        href="/signup"
                        className="gold-btn flex h-11 flex-1 items-center justify-center rounded-xl text-sm font-semibold"
                      >
                        Get started
                      </Link>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
};

export default Nav;