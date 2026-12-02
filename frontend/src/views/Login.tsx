"use client";

import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";
import api from "../services/api";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin, type CodeResponse } from "@react-oauth/google";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { ThemeToggle } from "../context/ThemeToggle";

interface FormData {
  email: string;
  password: string;
}

interface LoginResponse {
  isNewUser: boolean;
  ok: boolean;
  message: string;
  user: string;
}

export default function Login() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { checkAuth } = useAuth();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ mode: "onChange" });

  const googleAuth = async (auth: CodeResponse) => {
    try {
      if (auth.code) {
        const result = await api.get(
          `/user/auth/google?code=${encodeURIComponent(auth.code)}`,
          { withCredentials: true },
        );

        if (result.data.ok) {
          await checkAuth();
          toast.success("Login successful");
          router.replace("/profile");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Google sign-in failed");
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: googleAuth,
    onError: (err) => console.log(err),
    flow: "auth-code",
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await api.post<LoginResponse>(
        "/user/login",
        {
          email: data.email,
          password: data.password,
        },
        {
          withCredentials: true,
        },
      );

      if (res.data.ok) {
        await checkAuth();
        reset();
        toast.success("Welcome back to SmartOS");
        router.replace("/dashboard");
      } else {
        toast.error(res.data.message || "Invalid email or password");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ?? "Invalid email or password";
        setError("root", { message });
        toast.error(message);
      } else {
        setError("root", { message: "Something went wrong" });
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Left Visual Showcase Panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-10">
        <img
          src="/images/signupbg.avif"
          alt="SmartOS Academic Workspace"
          className="absolute inset-0 h-full w-full object-cover opacity-30 dark:opacity-25"
        />
        <div className="hero-radial-glow pointer-events-none absolute inset-0" />

        <div className="relative z-10 max-w-md space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--gold-solid)]">
            IIT Gandhinagar Student Portal
          </span>
          <h2 className="text-3xl font-bold leading-tight">
            Track every credit, slot, and semester milestone in{" "}
            <span className="font-serif italic font-normal gold-text">
              one workspace.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Built by Himanshu Raj · IIT Gandhinagar
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back,{" "}
              <span className="font-serif italic font-normal gold-text">
                Scholar
              </span>
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Log in with your @iitgn.ac.in account to continue.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Email Address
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
                Password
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
              {isSubmitting ? "Signing in…" : "Continue"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span className="text-xs text-[var(--text-muted)]">or</span>
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          <button
            type="button"
            onClick={() => handleGoogleLogin()}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--gold-border)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <FcGoogle size={19} />
            <span>Continue with Google</span>
          </button>

          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-[var(--gold-solid)] hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>

        <p className="text-center text-[11px] text-[var(--text-muted)]">
          SmartOS · Cookie-secured academic sessions
        </p>
      </div>
    </div>
  );
}
