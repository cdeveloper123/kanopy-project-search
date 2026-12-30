import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth, isEmailAllowed } from "@/auth";
import { getProjectById, type Milestone, type Project } from "@/lib/projects";
import Nav from "@/components/Nav";
import { CategoryBadge, StatusBadge } from "@/app/search/SearchClient";

type Params = Promise<{ id: string }>;

export default async function ProjectDetailPage({
  params,
}: {
  params: Params;
}) {
  const session = await auth();
  if (!session?.user || !isEmailAllowed(session.user.email)) {
    redirect("/signin?error=AccessDenied");
  }

  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <main className="flex-1 mx-auto w-full max-w-6xl px-5 py-8 sm:py-10">
        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition"
        >
          <BackArrow />
          Back to search
        </Link>

        <Hero project={project} />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Section title="Overview">
              <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                {project.description}
              </p>
            </Section>
            <ImpactCard impact={project.impact} />
            <MilestonesSection milestones={project.milestones} />
          </div>

          <aside className="space-y-6">
            <QuickFacts project={project} />
            <TeamCard leads={project.leads} teamSize={project.teamSize} />
            <StackCard stack={project.stack} />
          </aside>
        </div>
      </main>
    </>
  );
}

function Hero({ project }: { project: Project }) {
  return (
    <article className="mt-5 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] shadow-sm">
      <div className="relative border-b border-[color:var(--border)] bg-gradient-to-br from-emerald-50/80 via-[color:var(--card)] to-[color:var(--card)] px-7 py-7 dark:from-emerald-500/10 dark:via-[color:var(--card)]">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={project.category} />
          <StatusBadge status={project.status} />
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-[color:var(--muted)]">
            <DotIcon /> Updated {project.lastUpdated}
          </span>
        </div>
        <h1 className="mt-4 text-[26px] font-semibold tracking-tight leading-tight sm:text-[32px]">
          {project.title}
        </h1>
        <p className="mt-2 text-[color:var(--muted)]">{project.organization}</p>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {project.summary}
        </p>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function ImpactCard({ impact }: { impact: string }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-emerald-50/30 p-6 shadow-sm dark:border-emerald-500/20 dark:from-emerald-500/10 dark:to-emerald-500/5">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-300">
          <SparkleIcon />
        </span>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            Expected impact
          </h2>
          <p className="mt-1.5 leading-relaxed text-slate-800 dark:text-slate-100">
            {impact}
          </p>
        </div>
      </div>
    </section>
  );
}

function MilestonesSection({ milestones }: { milestones: Milestone[] }) {
  const doneCount = milestones.filter((m) => m.done).length;
  return (
    <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
          Milestones
        </h2>
        <span className="text-xs text-[color:var(--muted)]">
          {doneCount} / {milestones.length} complete
        </span>
      </div>
      <ol className="mt-5 relative space-y-5 before:absolute before:left-[11px] before:top-1 before:bottom-1 before:w-px before:bg-[color:var(--border)]">
        {milestones.map((m, i) => (
          <li key={i} className="relative flex items-start gap-4 pl-8">
            <span
              className={
                "absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-[color:var(--card)] " +
                (m.done
                  ? "bg-emerald-500 text-white"
                  : "bg-[color:var(--card)] text-[color:var(--muted-2)] border border-[color:var(--border-strong)]")
              }
            >
              {m.done ? <CheckIcon /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
            </span>
            <div className="flex-1">
              <p
                className={
                  "text-sm font-medium " +
                  (m.done
                    ? "text-slate-800 dark:text-slate-100"
                    : "text-[color:var(--muted)]")
                }
              >
                {m.label}
              </p>
              <p className="text-xs text-[color:var(--muted)]">{m.date}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function QuickFacts({ project }: { project: Project }) {
  return (
    <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
        Quick facts
      </h2>
      <dl className="mt-4 space-y-3.5">
        <Fact label="Location" value={project.location} />
        <Fact label="Timeline" value={`${project.startDate} → ${project.targetDate}`} />
        <Fact label="Team size" value={`${project.teamSize} people`} />
        <Fact label="Project ID" value={project.id} mono />
      </dl>
    </section>
  );
}

function TeamCard({
  leads,
  teamSize,
}: {
  leads: string[];
  teamSize: number;
}) {
  return (
    <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
        Team leads
      </h2>
      <ul className="mt-4 space-y-3">
        {leads.map((person) => {
          const initials = initialsOf(person);
          return (
            <li key={person} className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--accent-soft)] text-xs font-semibold text-[color:var(--accent-strong)] ring-1 ring-inset ring-emerald-500/20">
                {initials}
              </span>
              <span className="text-sm">{person}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-[color:var(--muted)]">
        Plus {Math.max(0, teamSize - leads.length)} other contributors.
      </p>
    </section>
  );
}

function StackCard({ stack }: { stack: string[] }) {
  return (
    <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
        Tech stack
      </h2>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <span
            key={s}
            className="inline-flex items-center rounded-md border border-[color:var(--border)] bg-[color:var(--card-soft)] px-2 py-0.5 text-[12px] font-medium text-slate-700 dark:text-slate-200"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}

function Fact({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[color:var(--muted-2)]">
        {label}
      </dt>
      <dd
        className={
          "mt-0.5 text-sm text-slate-800 dark:text-slate-100 " +
          (mono ? "font-mono text-[12.5px]" : "")
        }
      >
        {value}
      </dd>
    </div>
  );
}

function initialsOf(fullname: string): string {
  const name = fullname.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const parts = name.split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function BackArrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function DotIcon() {
  return <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />;
}
