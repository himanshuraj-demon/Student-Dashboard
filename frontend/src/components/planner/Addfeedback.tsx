"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { X, Calendar, BookOpen, MessageSquare } from "lucide-react";
import {
  type Feedback,
  type FeedbackType,
  FEEDBACK_TAGS,
} from "../../../constants/feedbacktypes";
import { createFeedback, updateFeedback } from "../../services/feedbackapi";
import { type User } from "../../context/AuthContext";

interface AddFeedbackModalProps {
  isOpen: boolean;
  currentUser: User;
  existingFeedback?: Feedback | null;
  onClose: () => void;
  onSaved: () => void;
}

interface FormValues {
  type: FeedbackType;
  semester: string;
  courseCode: string;
  title: string;
  content: string;
  tags: string[];
}

const TYPE_OPTIONS: {
  value: FeedbackType;
  label: string;
  icon: typeof Calendar;
}[] = [
  { value: "semester", label: "Semester", icon: Calendar },
  { value: "course", label: "Course", icon: BookOpen },
  { value: "general", label: "General", icon: MessageSquare },
];

const DEFAULT_VALUES: FormValues = {
  type: "general",
  semester: "",
  courseCode: "",
  title: "",
  content: "",
  tags: [],
};

export default function AddFeedbackModal({
  isOpen,
  currentUser,
  existingFeedback = null,
  onClose,
  onSaved,
}: AddFeedbackModalProps) {
  const isEditMode = Boolean(existingFeedback);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: DEFAULT_VALUES, mode: "onSubmit" });

  useEffect(() => {
    if (!isOpen) return;
    if (existingFeedback) {
      reset({
        type: existingFeedback.type,
        semester: existingFeedback.semester
          ? String(existingFeedback.semester)
          : "",
        courseCode: existingFeedback.courseCode ?? "",
        title: existingFeedback.title,
        content: existingFeedback.content,
        tags: existingFeedback.tags,
      });
    } else {
      reset(DEFAULT_VALUES);
    }
  }, [isOpen, existingFeedback, reset]);

  if (!isOpen) return null;
  if (currentUser.role !== "ADVISER") return null;

  const type = watch("type");
  const tags = watch("tags");

  function handleClose() {
    reset(DEFAULT_VALUES);
    onClose();
  }

  function selectType(next: FeedbackType) {
    setValue("type", next, { shouldValidate: false });
    if (next !== "semester") setValue("semester", "");
    if (next !== "course") setValue("courseCode", "");
    clearErrors(["semester", "courseCode"]);
  }

  function toggleTag(tag: string) {
    const current = getValues("tags");
    setValue(
      "tags",
      current.includes(tag)
        ? current.filter((t) => t !== tag)
        : [...current, tag],
    );
  }

  async function onSubmit(values: FormValues) {
    clearErrors("root");

    if (values.type === "semester" && !values.semester) {
      setError("semester", {
        type: "required",
        message: "Pick a semester number for this advice.",
      });
      return;
    }
    if (values.type === "course" && !values.courseCode.trim()) {
      setError("courseCode", {
        type: "required",
        message: "Add the course code this advice is for.",
      });
      return;
    }

    const payload = {
      type: values.type,
      semester:
        values.type === "semester" ? Number(values.semester) : undefined,
      courseCode:
        values.type === "course" ? values.courseCode.trim() : undefined,
      title: values.title.trim(),
      content: values.content.trim(),
      tags: values.tags,
    };

    try {
      if (isEditMode) {
        await updateFeedback(existingFeedback!._id, payload);
      } else {
        await createFeedback(payload);
      }
      onSaved();
      reset(DEFAULT_VALUES);
    } catch {
      setError("root", {
        type: "manual",
        message: isEditMode
          ? "Couldn't save your changes. Try again."
          : "Couldn't post this advice. Try again.",
      });
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs px-4">
      <div className="surface-card max-h-[90vh] w-full max-w-lg overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold-solid)]">
              {isEditMode ? "Edit Entry" : "New Entry"}
            </p>
            <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
              {isEditMode ? "Edit Your Advice" : "Share Your Advice"}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Advice Type
            </label>
            <div className="flex gap-2">
              {TYPE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isActive = type === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => selectType(opt.value)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {type === "semester" && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Semester
              </label>
              <input
                type="number"
                min={1}
                max={8}
                placeholder="e.g. 3"
                {...register("semester")}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
              />
              {errors.semester && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.semester.message}
                </p>
              )}
            </div>
          )}

          {type === "course" && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Course Code
              </label>
              <input
                type="text"
                placeholder="e.g. ES113"
                {...register("courseCode")}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-sm text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
              />
              {errors.courseCode && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.courseCode.message}
                </p>
              )}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Title
            </label>
            <input
              type="text"
              placeholder="Start the project early"
              {...register("title", {
                required: {
                  value: true,
                  message: "Give your advice a short title.",
                },
                maxLength: { value: 50, message: "Max length is 50" },
              })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Advice
            </label>
            <textarea
              rows={4}
              placeholder="Write the advice you wish someone had told you…"
              {...register("content", {
                required: {
                  value: true,
                  message: "Write out the advice itself.",
                },
                maxLength: { value: 200, message: "Max length is 200" },
              })}
              className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
            />
            {errors.content && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.content.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {FEEDBACK_TAGS.map((tag) => {
                const isActive = tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-xs transition cursor-pointer ${
                      isActive
                        ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>

          {errors.root && (
            <p className="text-xs text-rose-500">{errors.root.message}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="gold-btn rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting
                ? isEditMode
                  ? "Saving…"
                  : "Posting…"
                : isEditMode
                  ? "Save Changes"
                  : "Post Advice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
