"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";

const FAQ_CATEGORIES = [
  {
    id: "getting-started",
    label: "Account & Access",
    questions: [
      {
        q: "Who can create a SmartOS account?",
        a: "SmartOS is tailored for IIT Gandhinagar students. You can sign up with your @iitgn.ac.in email or continue directly with Google OAuth.",
      },
      {
        q: "Can I use the Timetable Generator without logging in?",
        a: "Yes. Both the Timetable Generator and Academic Details pages are open for quick planning without signing in.",
      },
    ],
  },
  {
    id: "grades",
    label: "Courses & Grade Import",
    questions: [
      {
        q: "How does portal grade import work?",
        a: "Copy your semester result rows from the IITGN student portal and paste them into Analytics → Semester. SmartOS automatically parses course codes, titles, credits, and grades.",
      },
      {
        q: "Are Minor courses tracked alongside my major branch?",
        a: "Yes. Set your active minor in the Minors page and both your Dashboard and Remaining Courses list will track your 20-credit minor progress.",
      },
    ],
  },
  {
    id: "themes",
    label: "Themes & Export",
    questions: [
      {
        q: "Can I switch between White and Pure Dark mode?",
        a: "Yes. Use the sun/moon toggle in the navbar, workspace header, or profile page anytime to switch between Pure White and Pure Dark mode.",
      },
      {
        q: "How do I export my generated timetable?",
        a: "Generate your timetable, click Fullscreen, and download it as a high-resolution PNG or landscape A4 PDF.",
      },
    ],
  },
];

const Contact = () => {
  const [activeCat, setActiveCat] = useState(FAQ_CATEGORIES[0].id);
  const [openQ, setOpenQ] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const selectedCategory = FAQ_CATEGORIES.find((c) => c.id === activeCat)!;

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-20">
        {/* CodeHelp-Style Split FAQ Accordion */}
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                Frequently Asked Questions
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Quick answers about SmartOS modules, portal sync, and
                timetables.
              </p>
            </div>
            <a
              href="mailto:hello@smartos.app"
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)] transition-colors"
            >
              Get Help <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Category Pills */}
            <div className="lg:col-span-4 space-y-2">
              {FAQ_CATEGORIES.map((cat) => {
                const active = cat.id === activeCat;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCat(cat.id);
                      setOpenQ(0);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "gold-btn"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <ChevronRight size={14} />
                  </button>
                );
              })}
            </div>

            {/* Right Accordion Questions */}
            <div className="lg:col-span-8 space-y-2.5">
              {selectedCategory.questions.map((item, idx) => {
                const isOpen = openQ === idx;
                return (
                  <div
                    key={item.q}
                    className="surface-card overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQ(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[var(--gold-solid)]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Card */}
        <div className="surface-card relative overflow-hidden p-8 sm:p-12">
          <div className="hero-radial-glow pointer-events-none absolute inset-0" />
          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--gold-solid)]">
                Get in touch
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Got feedback, or spotted a course mismatch?
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                We read every note from IITGN students. Tell us what would make
                your semester smoother.
              </p>
              <a
                href="mailto:himanshu.raj@iitgn.ac.in"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--gold-solid)] hover:underline"
              >
                himanshu.raj@iitgn.ac.in <ArrowUpRight size={14} />
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {sent ? (
                <div className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] p-5 text-sm font-medium text-[var(--text-primary)]">
                  Message recorded. Thank you for helping improve SmartOS.
                </div>
              ) : (
                <>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
                  />
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@iitgn.ac.in"
                    required
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
                  />
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What's on your mind?"
                    rows={4}
                    required
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="gold-btn w-full rounded-xl py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    Send Message
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
