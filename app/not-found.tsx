import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-5 py-16">
      <div className="text-center">
        <p className="text-sm font-medium text-[color:var(--accent)]">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Project not found
        </h1>
        <p className="mt-2 text-sm text-[color:var(--muted)]">
          That project doesn&apos;t exist, or the link is out of date.
        </p>
        <Link
          href="/search"
          className="mt-6 inline-block rounded-md bg-[color:var(--accent)] px-4 py-2 text-sm font-medium text-white dark:text-slate-950"
        >
          Back to search
        </Link>
      </div>
    </main>
  );
}
