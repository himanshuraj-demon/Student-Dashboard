"use client";

import { useEffect, useState } from "react";
import { useTitle } from "../hooks/useTitle";
import { useForm } from "react-hook-form";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";
import api from "../services/api";
import { ThemeToggle } from "../context/ThemeToggle";
import { SiGithub, SiCodeforces, SiLeetcode } from "react-icons/si";
import { CiLinkedin } from "react-icons/ci";
import {
  MdDriveFileRenameOutline,
  MdOutlineMailLock,
  MdOutlineSave,
} from "react-icons/md";
import { GoInfo } from "react-icons/go";
import { CgProfile } from "react-icons/cg";
import toast from "react-hot-toast";
import Link from "next/link";
import { LogOut, ShieldCheck } from "lucide-react";

interface FormData {
  name: string;
  email?: string;
  cpi: number;
  currentSemester: number;
  bio: string;
  linkedin: string;
  github: string;
  codeforces: string;
  codechef: string;
  creditsCompleted: number;
  branch: string;
  profileImg: string;
}

const Branch: string[] = [
  "Artificial Intelligence",
  "Chemical Engineering",
  "Civil Engineering",
  "Computer Science & Engineering",
  "Electrical Engineering",
  "Integrated Circuit Design & Technology",
  "Materials Engineering",
  "Mechanical Engineering",
];

const Profile = () => {
  const [isEditing, setEditing] = useState(false);
  const { user, setUser, logout } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ mode: "onChange" });

  const watchedCpi = watch("cpi");
  const watchedSemester = watch("currentSemester");
  const watchedCredits = watch("creditsCompleted");

  useEffect(() => {
    if (!user) return;
    reset({
      name: user.name || "",
      email: user.email || "",
      branch: user.details?.branch || "",
      currentSemester: user.details?.currentSemester || 1,
      cpi: user.details?.cpi || 0,
      creditsCompleted: user.details?.creditsCompleted || 0,
      bio: user.details?.bio || "",
      linkedin: user.details?.linkedin || "",
      github: user.details?.github || "",
      codeforces: user.details?.codeforcesHandle || "",
      codechef: user.details?.codechefHandle || "",
      profileImg: user.profileImageUrl,
    });
  }, [user, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      const res = await api.post(
        "/user/update-profile",
        {
          name: data.name,
          branch: data.branch,
          currentSemester: Number(data.currentSemester),
          cpi: Number(data.cpi),
          creditsCompleted: Number(data.creditsCompleted),
          bio: data.bio,
          linkedin: data.linkedin,
          github: data.github,
          codeforcesHandle: data.codeforces,
          codechefHandle: data.codechef,
        },
        { withCredentials: true },
      );
      setUser(res.data.user);
      setEditing(false);
      toast.success("Profile updated");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError("root", {
          message: error.response?.data?.message || error.message,
        });
      } else {
        setError("root", { message: "Something went wrong" });
      }
    }
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  useTitle("Profile");

  const inputClass =
    "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors focus:border-[var(--gold-border)] disabled:opacity-70 disabled:cursor-default";

  return (
    <div className="w-full min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] pb-16">
      {/* Minimalist Architectural Cover */}
      <div className="relative h-36 sm:h-44 border-b border-[var(--border-subtle)] bg-[var(--bg-sidebar)] overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="hero-radial-glow absolute inset-0" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Avatar & Action Row */}
        <div className="relative -mt-12 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--gold-border)] bg-[var(--bg-surface)] bg-cover bg-center shadow-[var(--shadow-floating)]"
              style={
                user?.profileImageUrl
                  ? { backgroundImage: `url(${user.profileImageUrl})` }
                  : undefined
              }
            >
              {!user?.profileImageUrl && (
                <span className="text-2xl font-bold gold-text">{initials}</span>
              )}
            </div>

            <div className="pb-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] truncate">
                  {user?.name || "Your Name"}
                </h1>
                {user?.role && (
                  <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--gold-solid)]">
                    {user.role}
                  </span>
                )}
              </div>
              <p className="mt-0.5 font-mono text-xs sm:text-sm text-[var(--text-muted)] truncate">
                {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
          </div>
        </div>

        {/* 3 KPI Stat Tiles */}
        <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="surface-card p-4 sm:p-5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              CPI
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold gold-text">
              {Number(watchedCpi || user?.details?.cpi || 0).toFixed(2)}
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              Cumulative performance
            </p>
          </div>
          <div className="surface-card p-4 sm:p-5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Semester
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {watchedSemester || user?.details?.currentSemester || "—"}
              <span className="text-sm font-normal text-[var(--text-muted)]">
                th
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              Current semester
            </p>
          </div>
          <div className="surface-card p-4 sm:p-5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Credits
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {watchedCredits || user?.details?.creditsCompleted || 0}
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              Completed so far
            </p>
          </div>
        </div>

        {/* Form Sections */}
        <form
          id="profile-form"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div className="surface-card p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              <CgProfile size={17} className="text-[var(--gold-solid)]" />
              <span>Personal Information</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  Full Name
                </label>
                <input
                  {...register("name")}
                  className={inputClass}
                  disabled={!isEditing}
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  <MdOutlineMailLock size={14} /> Email
                </label>
                <input
                  {...register("email")}
                  disabled
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  <GoInfo size={14} /> Branch
                </label>
                <select
                  {...register("branch")}
                  disabled={!isEditing}
                  className={inputClass}
                >
                  {Branch.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  <GoInfo size={14} /> Current Semester
                </label>
                <select
                  {...register("currentSemester", { valueAsNumber: true })}
                  disabled={!isEditing}
                  className={inputClass}
                >
                  {[...Array(12)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  <GoInfo size={14} /> CPI
                </label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  max={10}
                  {...register("cpi", { valueAsNumber: true })}
                  disabled={!isEditing}
                  className={inputClass}
                />
                {errors.cpi && (
                  <span className="text-xs font-medium text-rose-500">
                    {String(errors.cpi.message)}
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  <GoInfo size={14} /> Credits Completed
                </label>
                <input
                  type="number"
                  min={0}
                  {...register("creditsCompleted", { valueAsNumber: true })}
                  disabled={!isEditing}
                  className={inputClass}
                />
                {errors.creditsCompleted && (
                  <span className="text-xs font-medium text-rose-500">
                    {String(errors.creditsCompleted.message)}
                  </span>
                )}
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                  About Me
                </label>
                <textarea
                  rows={3}
                  {...register("bio")}
                  disabled={!isEditing}
                  className={`${inputClass} resize-none`}
                  placeholder="Write something about yourself…"
                />
              </div>
            </div>
          </div>

          {/* Profiles & Handles */}
          <div className="surface-card p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2 border-b border-[var(--border-subtle)] pb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              <SiGithub size={15} className="text-[var(--gold-solid)]" />
              <span>Profiles &amp; Handles</span>
            </div>

            {!isEditing ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    name: "LinkedIn",
                    val: user?.details?.linkedin,
                    Icon: CiLinkedin,
                    color: "text-sky-500",
                  },
                  {
                    name: "GitHub",
                    val: user?.details?.github,
                    Icon: SiGithub,
                    color: "text-[var(--text-primary)]",
                  },
                  {
                    name: "Codeforces",
                    val: user?.details?.codeforcesHandle,
                    Icon: SiCodeforces,
                    color: "text-rose-500",
                  },
                  {
                    name: "LeetCode",
                    val: user?.details?.codechefHandle,
                    Icon: SiLeetcode,
                    color: "text-[var(--gold-solid)]",
                  },
                ].map(({ name, val, Icon, color }) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5"
                  >
                    <Icon size={20} className={color} />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                        {name}
                      </p>
                      <p className="truncate font-mono text-sm text-[var(--text-primary)]">
                        {val || "—"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                    <CiLinkedin size={15} /> LinkedIn Handle
                  </label>
                  <input
                    {...register("linkedin")}
                    className={inputClass}
                    placeholder="handle only"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                    <SiGithub size={14} /> GitHub Handle
                  </label>
                  <input
                    {...register("github")}
                    className={inputClass}
                    placeholder="handle only"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                    <SiCodeforces size={14} /> Codeforces Handle
                  </label>
                  <input
                    {...register("codeforces")}
                    className={inputClass}
                    placeholder="handle only"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                    <SiLeetcode size={14} /> LeetCode Handle
                  </label>
                  <input
                    {...register("codechef")}
                    className={inputClass}
                    placeholder="handle only"
                  />
                </div>
              </div>
            )}
          </div>

          {errors.root && (
            <p className="text-center text-xs font-medium text-rose-500">
              {errors.root.message}
            </p>
          )}

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div>
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--gold-solid)] hover:opacity-90 transition-opacity"
                >
                  <ShieldCheck size={15} />
                  Open Admin Panel
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3 ml-auto">
              {isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="gold-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <MdOutlineSave size={16} />
                    {isSubmitting ? "Saving…" : "Save Changes"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-500 hover:bg-rose-500/15 transition-colors cursor-pointer"
                  >
                    <LogOut size={14} />
                    Log Out
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="gold-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    <MdDriveFileRenameOutline size={16} />
                    Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
