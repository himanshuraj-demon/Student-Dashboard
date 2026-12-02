"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "../../../constants";
import { useAuth } from "../../hooks/useAuth";
import Image from "next/image";
import {
  GraduationCap,
  PanelLeftClose,
  PanelLeftOpen,
  User as UserIcon,
  ShieldCheck,
  Home,
} from "lucide-react";

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(true);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <aside
      className={`hidden md:flex sticky top-0 h-dvh shrink-0 flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] transition-all duration-300 ease-in-out ${
        collapsed ? "w-[74px]" : "w-64"
      }`}
    >
      {/* Top Brand Header */}
      <div className="flex flex-col flex-1 min-h-0">
        <div
          className={`flex items-center h-16 border-b border-[var(--border-subtle)] px-4 ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 group min-w-0">
            <Image src={"/iconimage.svg"} alt="logo" height={35} width={35}/>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] leading-none">
                  Smart<span className="gold-text">OS</span>
                </span>
              </div>
            )}
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <PanelLeftClose size={15} />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <PanelLeftOpen size={15} />
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {!collapsed && (
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Workspace
            </p>
          )}
          <ul className="space-y-1">
            {links.map((link) => {
              const isActive =
                pathname === link.path || pathname?.startsWith(`${link.path}/`);
              return (
                <li key={link.key}>
                  <Link
                    href={link.path}
                    title={collapsed ? link.name : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                      collapsed ? "justify-center px-2" : ""
                    } ${
                      isActive
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--gold-border)] shadow-xs"
                        : "text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-elevated)]/70 hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {isActive && !collapsed && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-[var(--gold-solid)]" />
                    )}
                    <span
                      className={`shrink-0 transition-colors ${
                        isActive
                          ? "text-[var(--gold-solid)]"
                          : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {link.icon}
                    </span>
                    {!collapsed && (
                      <span className="truncate">{link.name}</span>
                    )}
                  </Link>
                </li>
              );
            })}

            {user?.role === "ADMIN" && (
              <li>
                <Link
                  href="/admin"
                  title={collapsed ? "Admin" : undefined}
                  className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    collapsed ? "justify-center px-2" : ""
                  } ${
                    pathname === "/admin"
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--gold-border)]"
                      : "text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-elevated)]/70 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <ShieldCheck
                    size={18}
                    className={
                      pathname === "/admin"
                        ? "text-[var(--gold-solid)]"
                        : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                    }
                  />
                  {!collapsed && <span className="truncate">Admin Panel</span>}
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>

      {/* Bottom Profile & Landing Link */}
      <div className="border-t border-[var(--border-subtle)] p-3 space-y-2">


        <Link
          href={user ? "/profile" : "/login"}
          title={collapsed ? user?.name || "Profile" : undefined}
          className={`flex items-center gap-3 rounded-xl p-2 transition-all border ${
            pathname === "/profile"
              ? "border-[var(--gold-border)] bg-[var(--bg-elevated)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--gold-border)]"
          } ${collapsed ? "justify-center" : ""}`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--gold-border)] bg-[var(--gold-soft)] text-xs font-bold text-[var(--gold-solid)]">
            {user?.profileImageUrl ? (
              <img
                src={user.profileImageUrl}
                alt={user.name}
                className="h-full w-full object-cover"
              />
            ) : user ? (
              initials
            ) : (
              <UserIcon size={16} />
            )}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                {user?.name || "Sign In"}
              </p>
              <p className="truncate text-[10px] text-[var(--text-muted)]">
                {user?.details?.branch
                  ? `Sem ${user.details.currentSemester} · ${user.details.branch}`
                  : user?.email || "Guest mode"}
              </p>
            </div>
          )}
        </Link>
      </div>
    </aside>
  );
};

export default Navbar;
