"use client";

import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
const columns = [
  {
    title: "Workspace",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Timetable Generator", href: "/timetable" },
      { label: "Semester Planner", href: "/planner" },
      { label: "Notes & To-Dos", href: "/work" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "Courses & Baskets", href: "/courses" },
      { label: "Grade Analytics", href: "/analytics" },
      { label: "Academic Calendar", href: "/calender" },
      { label: "Minor Programs", href: "/minors" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Degree Details", href: "/details" },
      { label: "Competitive Tracker", href: "/competitive" },
      { label: "Log In", href: "/login" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 pt-14 pb-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src={"/iconimage.svg"} alt="logo" height={35} width={35}/>
              <span className="text-2xl font-bold text-[var(--text-primary)]">
                Smart<span className="gold-text">OS</span>
              </span>
            </Link>
            <p className="mt-3.5 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
              The academic dashboard for IIT Gandhinagar students who&apos;d
              rather plan their semester clearly than reconstruct it later.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[FaGithub, FaXTwitter, FaLinkedinIn].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#contact"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--gold-border)] hover:text-[var(--gold-solid)]"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h5 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                {col.title}
              </h5>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--gold-solid)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] md:flex-row">
          <span>
            © {new Date().getFullYear()} SmartOS · Built by Himanshu Raj (IIT
            Gandhinagar).
          </span>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
