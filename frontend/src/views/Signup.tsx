"use client";

import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import api from "../services/api";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin, type CodeResponse } from "@react-oauth/google";
import { useAuth } from "../hooks/useAuth";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { ThemeToggle } from "../context/ThemeToggle";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Signup() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showCPassword, setShowCPassword] = useState<boolean>(false);
  const { checkAuth } = useAuth();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ mode: "onChange" });

  const delay = (s: number) =>
    new Promise((resolve) => setTimeout(resolve, s * 1000));

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return "Weak Password";
    if (score <= 4) return "Medium Password";
    return "Strong Password";
  };

  const onSubmit = async (data: FormData) => {
    try {
      const res = await api.post("/user/signup", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      await delay(1.5);
      reset();
      toast.success(res.data.message);
      router.replace("/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
      } else {
        setError("root", { message: "Something went wrong" });
      }
    }
  };

  const googleAuth = async (auth: CodeResponse) => {
    try {
      if (auth.code) {
        const result = await api.get(
          `/user/auth/google?code=${encodeURIComponent(auth.code)}`,
          { withCredentials: true },
        );

        if (result.data.ok) {
          await checkAuth();
          reset();
          toast.success("Sign Up Successful — please update your profile");
          router.replace("/profile");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Google sign-up failed");
    }
  };

  const handleGoogleSignup = useGoogleLogin({
    onSuccess: googleAuth,
    onError: (err) => console.log(err),
    flow: "auth-code",
  });

  const password = watch("password", "");
  const strength = password ? getPasswordStrength(password) : null;

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Left Form Panel */}
      <div className="flex flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-8">
          <div className="mb-7">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Create your{" "}
              <span className="font-serif italic font-normal gold-text">
                SmartOS
              </span>{" "}
              account
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Register with your @iitgn.ac.in email or Google.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Full Name / Username
              </label>
              <input
                placeholder="e.g. Aarav Sharma"
                {...register("name", {
                  required: { value: true, message: "Username Required" },
                  maxLength: { value: 30, message: "Max length is 30" },
                })}
                type="text"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none transition-colors"
              />
              {errors.name && (
                <span className="block text-xs font-medium text-rose-500">
                  {String(errors.name.message)}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Institute Email
              </label>
              <input
                placeholder="you@iitgn.ac.in"
                {...register("email", {
                  required: { value: true, message: "Email Required" },
                  maxLength: { value: 40, message: "Max length is 40" },
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@iitgn\.ac\.in$/,
                    message: "Only @iitgn.ac.in email allowed",
                  },
                })}
                type="email"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none transition-colors"
              />
              {errors.email && (
                <span className="block text-xs font-medium text-rose-500">
                  {String(errors.email.message)}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Create Password
              </label>
              <div className="relative">
                <input
                  {...register("password", {
                    required: { value: true, message: "Password Required" },
                    minLength: { value: 8, message: "Min length is 8" },
                    maxLength: { value: 50, message: "Max length is 50" },
                  })}
                  placeholder="Min. 8 characters"
                  type={showPassword ? "text" : "password"}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showPassword ? (
                    <IoEyeOffOutline size={18} />
                  ) : (
                    <IoEyeOutline size={18} />
                  )}
                </button>
              </div>
              {errors.password && (
                <span className="block text-xs font-medium text-rose-500">
                  {String(errors.password.message)}
                </span>
              )}
              {strength && (
                <span
                  className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    strength === "Weak Password"
                      ? "bg-rose-500/10 text-rose-500"
                      : strength === "Medium Password"
                        ? "bg-amber-500/10 text-amber-500"
                        : "bg-emerald-500/10 text-emerald-500"
                  }`}
                >
                  {strength}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  {...register("confirmPassword", {
                    required: {
                      value: true,
                      message: "This field is required",
                    },
                    validate: (value: string) =>
                      value === password || "Passwords do not match",
                  })}
                  placeholder="Re-enter password"
                  type={showCPassword ? "text" : "password"}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowCPassword(!showCPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showCPassword ? (
                    <IoEyeOffOutline size={18} />
                  ) : (
                    <IoEyeOutline size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="block text-xs font-medium text-rose-500">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            {errors.root && (
              <p className="text-center text-xs font-medium text-rose-500">
                {errors.root.message}
              </p>
            )}

            <button
              disabled={isSubmitting}
              type="submit"
              className="gold-btn w-full rounded-xl py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span className="text-xs text-[var(--text-muted)]">or</span>
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          <button
            type="button"
            onClick={() => handleGoogleSignup()}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--gold-border)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <FcGoogle size={19} />
            <span>Sign up with Google</span>
          </button>

          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[var(--gold-solid)] hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>

        <p className="text-center text-[11px] text-[var(--text-muted)]">
          SmartOS · Academic Management for IIT Gandhinagar
        </p>
      </div>

      {/* Right Visual Panel */}
      <div className="relative hidden lg:flex flex-col justify-end overflow-hidden border-l border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-10">
        <img
          src="/images/signupbg.avif"
          alt="SmartOS Study Visual"
          className="absolute inset-0 h-full w-full object-cover opacity-20 dark:opacity-25"
        />
        <div className="hero-radial-glow pointer-events-none absolute inset-0" />


        <div className="relative z-10 max-w-md space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold-solid)]">
            Made by Himanshu Raj
          </p>
          <h2 className="text-3xl font-bold leading-tight">
            Built for IIT Gandhinagar students who value{" "}
            <span className="font-serif italic font-normal gold-text">
              clarity.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Degree requirements, timetable generation, minors, notes, and coding
            contests — unified.
          </p>
        </div>
      </div>
    </div>
  );
}
