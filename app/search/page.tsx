import { redirect } from "next/navigation";
import { auth, isEmailAllowed } from "@/auth";
import { projects } from "@/lib/projects";
import Nav from "@/components/Nav";
import SearchClient from "./SearchClient";

export default async function SearchPage() {
  const session = await auth();
  if (!session?.user || !isEmailAllowed(session.user.email)) {
    redirect("/signin?error=AccessDenied");
  }

  const govCount = projects.filter((p) => p.category === "Government").length;
  const swCount = projects.filter((p) => p.category === "Software").length;

  return (
    <>
      <Nav />
      <main className="flex-1 mx-auto w-full max-w-6xl px-5 py-10 sm:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[color:var(--accent)]">
              Internal directory
            </p>
            <h1 className="mt-1 text-[28px] font-semibold tracking-tight sm:text-[32px]">
              Projects
            </h1>
            <p className="mt-1.5 text-sm text-[color:var(--muted)] max-w-xl">
              Search across every active Kanopy initiative. Click a card to
              open its detail page.
            </p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--border)] bg-white px-3 py-1 font-medium text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              {govCount} Government
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--border)] bg-white px-3 py-1 font-medium text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              {swCount} Software
            </span>
          </div>
        </div>
        <SearchClient projects={projects} />
      </main>
    </>
  );
}
