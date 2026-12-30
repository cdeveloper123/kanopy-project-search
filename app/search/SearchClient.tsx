"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/projects";

type Filter = ProjectCategory | "All";
const FILTERS: Filter[] = ["All", "Government", "Software"];

export default function SearchClient({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== "All" && p.category !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.organization.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [projects, query, filter]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search projects</span>
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, organization, category, status…"
            className="w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] pl-10 pr-4 py-2.5 text-sm shadow-sm outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[color:var(--ring)]"
          />
        </label>
        <div
          role="tablist"
          aria-label="Filter by category"
          className="inline-flex rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] p-1 shadow-sm"
        >
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={
                  "rounded-md px-3 py-1.5 text-sm font-medium transition " +
                  (active
                    ? "bg-[color:var(--accent)] text-white shadow-sm dark:text-slate-950"
                    : "text-[color:var(--muted)] hover:text-[color:var(--foreground)]")
                }
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 text-xs text-[color:var(--muted)]">
        Showing{" "}
        <span className="font-medium text-[color:var(--foreground)]">
          {results.length}
        </span>{" "}
        of {projects.length} projects
        {query.trim() ? (
          <>
            {" "}
            matching{" "}
            <span className="font-medium text-[color:var(--foreground)]">
              &ldquo;{query.trim()}&rdquo;
            </span>
          </>
        ) : null}
      </div>

      {results.length === 0 ? (
        <EmptyState query={query} filter={filter} />
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {results.map((p) => (
            <li key={p.id}>
              <Link
                href={`/projects/${p.id}`}
                className="group block h-full rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold tracking-tight text-[15.5px] leading-snug group-hover:text-[color:var(--accent)]">
                    {p.title}
                  </h3>
                  <ArrowIcon />
                </div>
                <p className="mt-1 text-sm text-[color:var(--muted)]">
                  {p.organization}
                </p>
                <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {p.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <CategoryBadge category={p.category} />
                  <StatusBadge status={p.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EmptyState({ query, filter }: { query: string; filter: Filter }) {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-[color:var(--border-strong)] bg-[color:var(--card)]/60 p-10 text-center">
      <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        <SearchIcon static />
      </div>
      <p className="text-base font-semibold">No matching projects</p>
      <p className="mt-1 text-sm text-[color:var(--muted)]">
        {query.trim()
          ? `We couldn't find anything matching "${query.trim()}"`
          : "No projects match the selected filter"}
        {filter !== "All" ? ` in ${filter}.` : "."} Try a different term or
        category.
      </p>
    </div>
  );
}

function SearchIcon({ static: isStatic }: { static?: boolean } = {}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={
        isStatic
          ? "h-5 w-5"
          : "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted-2)]"
      }
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-1 shrink-0 text-[color:var(--muted-2)] transition group-hover:translate-x-0.5 group-hover:text-[color:var(--accent)]"
    >
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}

export function CategoryBadge({ category }: { category: ProjectCategory }) {
  const styles =
    category === "Government"
      ? "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-500/25"
      : "bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-500/10 dark:text-purple-300 dark:ring-purple-500/25";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ring-1 ring-inset ${styles}`}
    >
      {category}
    </span>
  );
}

export function StatusBadge({ status }: { status: Project["status"] }) {
  const map: Record<Project["status"], string> = {
    Planning:
      "bg-slate-50 text-slate-700 ring-slate-200 dark:bg-slate-700/30 dark:text-slate-300 dark:ring-slate-600",
    "In Progress":
      "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25",
    "In Review":
      "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/25",
    Launched:
      "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/25",
    "On Hold":
      "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/25",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ring-1 ring-inset ${map[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
