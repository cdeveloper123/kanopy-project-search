import Link from "next/link";
import { auth, signOut } from "@/auth";
import ThemeToggle from "./ThemeToggle";

export default async function Nav() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-20 border-b border-[color:var(--border)] bg-white/70 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 dark:bg-slate-950/70 dark:supports-[backdrop-filter]:bg-slate-950/60">
      <div className="mx-auto max-w-6xl px-5 py-3.5 flex items-center justify-between">
        <Link href="/search" className="flex items-center gap-2.5 group">
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-semibold shadow-sm ring-1 ring-emerald-900/10">
            K
          </span>
          <span className="font-semibold tracking-tight text-[15px]">
            Kanopy{" "}
            <span className="text-[color:var(--muted)] font-medium">
              Project Search
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-medium text-[color:var(--accent-strong)] ring-1 ring-inset ring-emerald-200/70 dark:ring-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {user.email}
            </div>
          ) : null}
          <ThemeToggle />
          {user ? (
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/signin" });
              }}
            >
              <button
                type="submit"
                className="rounded-md border border-[color:var(--border)] bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-[color:var(--border-strong)] transition dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Sign out
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </header>
  );
}
