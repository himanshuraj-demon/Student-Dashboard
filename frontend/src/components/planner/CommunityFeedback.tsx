"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  BookOpen,
  MessageSquare,
  GraduationCap,
  LayoutGrid,
  Pencil,
  Trash2,
} from "lucide-react";
import { type User } from "../../context/AuthContext";
import {
  type Feedback,
  type GroupFilter,
  type SortOption,
  FEEDBACK_TAGS,
  type VoteValue,
} from "../../../constants/feedbacktypes";
import { voteFeedback, deleteFeedback } from "../../services/feedbackapi";
import AddFeedbackModal from "./Addfeedback";
import ConfirmDialog from "./ConfirmDialog";
import { useAuth } from "../../hooks/useAuth";
import api from "../../services/api";

interface CommunityFeedbackProps {
  currentUser: User;
}

const GROUPS: { value: GroupFilter; label: string; icon: typeof Calendar }[] =
  [
    { value: "all", label: "All Advice", icon: LayoutGrid },
    { value: "semester", label: "Semester Advice", icon: Calendar },
    { value: "course", label: "Course Advice", icon: BookOpen },
    { value: "general", label: "General Advice", icon: MessageSquare },
  ];

const SORTS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "mostHelpful", label: "Most Helpful" },
  { value: "mostLiked", label: "Most Liked" },
];

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function catalogStamp(item: Feedback): string {
  if (item.type === "semester") return `SEM ${item.semester ?? "—"}`;
  if (item.type === "course") return item.courseCode ?? "COURSE";
  return "GENERAL";
}

export default function CommunityFeedback({
  currentUser,
}: CommunityFeedbackProps) {
  const { feedbacks, setFeedbacks } = useAuth();
  const [group, setGroup] = useState<GroupFilter>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [activeTags, setActiveTags] = useState<Set<string>>(new Set());
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [editingFeedback, setEditingFeedback] = useState<Feedback | null>(null);
  const [deletingFeedback, setDeletingFeedback] = useState<Feedback | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isAdviser = currentUser.role === "ADVISER";
  const isAdmin = currentUser.role === "ADMIN";

  function toggleTag(tag: string) {
    setActiveTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  }

  const visibleFeedbacks = useMemo(() => {
    let list = feedbacks;
    if (group !== "all") list = list.filter((f) => f.type === group);
    if (activeTags.size > 0) {
      list = list.filter((f) => f.tags.some((t) => activeTags.has(t)));
    }
    const sorted = [...list];
    if (sort === "newest") {
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    } else if (sort === "mostLiked") {
      sorted.sort((a, b) => b.likes - a.likes);
    } else if (sort === "mostHelpful") {
      sorted.sort((a, b) => b.likes - b.dislikes - (a.likes - a.dislikes));
    }
    return sorted;
  }, [feedbacks, group, activeTags, sort]);

  function handleVote(id: string, value: Exclude<VoteValue, null>) {
    let nextVoteForApi: VoteValue = value;

    setFeedbacks((prev) =>
      prev.map((f) => {
        if (f._id !== id) return f;
        const prevVote = f.myVote ?? null;
        let likes = f.likes;
        let dislikes = f.dislikes;
        let nextVote: VoteValue = value;

        if (prevVote === value) {
          nextVote = null;
          if (value === "like") likes -= 1;
          else dislikes -= 1;
        } else {
          if (prevVote === "like") likes -= 1;
          if (prevVote === "dislike") dislikes -= 1;
          if (value === "like") likes += 1;
          else dislikes += 1;
        }

        nextVoteForApi = nextVote;
        return { ...f, likes, dislikes, myVote: nextVote };
      }),
    );

    voteFeedback(id, nextVoteForApi).catch(() => {});
  }

  async function handleSaved() {
    const feedbackRes = await api.get("/feedback");
    setFeedbacks(feedbackRes.data);
    setIsAddOpen(false);
    setEditingFeedback(null);
  }

  async function handleConfirmDelete() {
    if (!deletingFeedback) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteFeedback(deletingFeedback._id);
      setFeedbacks((prev) =>
        prev.filter((f) => f._id !== deletingFeedback._id),
      );
      setDeletingFeedback(null);
    } catch {
      setDeleteError("Couldn't delete this advice. Try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-5 py-4">
        <div>
          <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
            Community Feedback &amp; Senior Advice
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Verified notes from advisers across semesters and courses
          </p>
        </div>
        {isAdviser && (
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="gold-btn flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Advice
          </button>
        )}
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-[var(--border-subtle)] px-4 pt-3">
        {GROUPS.map((g) => {
          const Icon = g.icon;
          const isActive = group === g.value;
          return (
            <button
              key={g.value}
              type="button"
              onClick={() => setGroup(g.value)}
              className={`-mb-px flex shrink-0 items-center gap-1.5 rounded-t-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                isActive
                  ? "border border-b-0 border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--gold-solid)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {g.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-3 border-b border-[var(--border-subtle)] px-5 py-3.5 bg-[var(--bg-elevated)]/30">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Sort
          </span>
          <div className="flex gap-1.5">
            {SORTS.map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => setSort(s.value)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  sort === s.value
                    ? "gold-btn"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--gold-border)]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Tags
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FEEDBACK_TAGS.map((tag) => {
              const isActive = activeTags.has(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition cursor-pointer ${
                    isActive
                      ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        {visibleFeedbacks.length === 0 && (
          <p className="py-10 text-center text-xs text-[var(--text-muted)]">
            No advice matches these filters yet.
          </p>
        )}

        {visibleFeedbacks.map((item) => {
          const isAuthor = String(item.user._id) === String(currentUser._id);
          const canEdit = isAuthor;
          const canDelete = isAuthor || isAdmin;

          return (
            <article
              key={item._id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-4"
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <GraduationCap className="h-3.5 w-3.5 text-[var(--gold-solid)]" />
                    <span className="font-medium text-[var(--text-primary)]">
                      {item.user.name}
                    </span>
                    {item.user.details?.branch && (
                      <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)]">
                        {item.user.details.branch}
                      </span>
                    )}
                    <span className="text-[var(--text-muted)]">
                      · {formatRelativeTime(item.createdAt)}
                    </span>
                  </div>
                </div>

                <span className="shrink-0 rounded-lg border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--gold-solid)]">
                  {catalogStamp(item)}
                </span>
              </div>

              <p className="mb-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.content}
              </p>

              <div className="mb-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() => handleVote(item._id, "like")}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    item.myVote === "like"
                      ? "bg-emerald-500/15 text-emerald-500"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  {item.likes}
                </button>
                <button
                  type="button"
                  onClick={() => handleVote(item._id, "dislike")}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    item.myVote === "dislike"
                      ? "bg-rose-500/15 text-rose-500"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <ThumbsDown className="h-3.5 w-3.5" />
                  {item.dislikes}
                </button>

                {(canEdit || canDelete) && (
                  <div className="ml-auto flex items-center gap-1">
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => setEditingFeedback(item)}
                        className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteError(null);
                          setDeletingFeedback(item);
                        }}
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <AddFeedbackModal
        isOpen={isAddOpen || Boolean(editingFeedback)}
        currentUser={currentUser}
        existingFeedback={editingFeedback}
        onClose={() => {
          setIsAddOpen(false);
          setEditingFeedback(null);
        }}
        onSaved={handleSaved}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingFeedback)}
        title="Delete this advice?"
        description={
          deletingFeedback
            ? `"${deletingFeedback.title}" will be removed for everyone. This can't be undone.`
            : ""
        }
        confirmLabel="Delete"
        isConfirming={isDeleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeletingFeedback(null);
          setDeleteError(null);
        }}
      />
    </div>
  );
}
