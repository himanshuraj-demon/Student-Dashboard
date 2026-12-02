"use client";

import { useEffect, useState } from "react";
import { getUsers, updateRole } from "../services/adminapi";
import { type User } from "../context/AuthContext";
import { useAuth } from "../hooks/useAuth";
import AdminError from "./AdminError";
import { ShieldCheck } from "lucide-react";

interface Props {
  currentUser?: {
    _id: string;
    role: string;
  };
}

const AdminPage = ({ currentUser }: Props) => {
  const { user: authUser } = useAuth();
  const activeUser = currentUser || authUser;
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    void fetchUsers();
  }, []);

  if (activeUser && activeUser.role !== "ADMIN") {
    return <AdminError />;
  }

  const handleRoleChange = async (userId: string, role: string) => {
    try {
      const updatedUser = await updateRole(userId, role);
      setUsers((prev) => prev.map((u) => (u._id === userId ? updatedUser : u)));
    } catch (err) {
      console.error(err);
      alert("Failed to update role");
    }
  };

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8 min-h-[calc(100dvh-4rem)]">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            User Management
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Review, manage, and update user access levels across SmartOS.
          </p>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        {loading ? (
          <div className="space-y-4 p-6 animate-pulse">
            <div className="h-5 w-1/4 rounded bg-[var(--bg-elevated)]" />
            <div className="h-10 rounded bg-[var(--bg-elevated)]" />
            <div className="h-10 rounded bg-[var(--bg-elevated)]" />
            <div className="h-10 rounded bg-[var(--bg-elevated)]" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <tr>
                  <th className="px-6 py-3.5">Name</th>
                  <th className="px-6 py-3.5">Email Address</th>
                  <th className="px-6 py-3.5">Role Authorization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {users.map((u) => (
                  <tr
                    key={u._id}
                    className="transition-colors hover:bg-[var(--bg-elevated)]/50"
                  >
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-[var(--text-primary)]">
                      {u.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-[var(--text-secondary)]">
                      {u.email}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      {u._id === activeUser?._id ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold-solid)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-solid)]" />
                          {u.role} (You)
                        </span>
                      ) : (
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleRoleChange(u._id, e.target.value)
                          }
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--gold-border)] cursor-pointer"
                        >
                          <option value="NORMAL">NORMAL</option>
                          <option value="ADVISER">ADVISER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
