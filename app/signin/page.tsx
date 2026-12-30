import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import ThemeToggle from "@/components/ThemeToggle";

type SearchParams = Promise<{ error?: string; callbackUrl?: string }>;

export default async function SignInPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const session = await auth();
  if (session?.user) redirect("/search");

  const { error, callbackUrl } = await searchParams;
  const denied =
    error === "AccessDenied" ||
    error === "Verification" ||
    error === "OAuthAccountNotLinked";

  return (
    <main className="flex-1 flex items-center justify-center px-5 py-16">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-semibold text-2xl shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-900/10">
            K
          </span>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-[22px] font-semibold tracking-tight">
            Welcome to Kanopy Project Search
          </h1>
          <p className="mt-1.5 text-sm text-[color:var(--muted)]">
            Sign in with your Kanopy Google account to browse projects.
          </p>
        </div>

        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]/90 backdrop-blur p-6 shadow-sm shadow-slate-200/40 dark:shadow-black/40">
          {denied ? (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50/70 px-4 py-3 text-sm dark:border-red-500/30 dark:bg-red-500/10"
            >
              <p className="font-semibold text-red-800 dark:text-red-300">
                Access denied
              </p>
              <p className="mt-1 text-red-700/90 dark:text-red-200/90">
                That Google account isn&apos;t on the Kanopy team allowlist.
                Ask an admin to add your email, or try an approved account.
              </p>
            </div>
          ) : null}

          <form
            action={async () => {
              "use server";
              await signIn("google", {
                redirectTo: callbackUrl ?? "/search",
              });
            }}
          >
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-3 rounded-lg bg-white border border-[color:var(--border-strong)] px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50 shadow-sm transition dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              <GoogleMark />
              Continue with Google
            </button>
          </form>

          <div className="mt-5 flex items-start gap-2 text-xs text-[color:var(--muted)]">
            <LockIcon />
            <p>
              Server-side allowlist enforcement. Only Google accounts with a
              verified email on the Kanopy allowlist can sign in or view
              project data.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[color:var(--muted-2)]">
          Need access? Ping the Kanopy admin team.
        </p>
      </div>
    </main>
  );
}

function GoogleMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6 8-11.3 8a12 12 0 1 1 8-21l5.7-5.7A19.9 19.9 0 0 0 24 4a20 20 0 1 0 19.6 16.5Z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.2 8 3l5.6-5.6A19.9 19.9 0 0 0 24 4 20 20 0 0 0 6.3 14.7Z"
      />
      <path
        fill="#4CAF50"
        d="M24 44a20 20 0 0 0 13.4-5.1l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.7-3.3-11.3-8l-6.5 5A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.7l6.2 5.2c-.4.4 6.6-4.8 6.6-14.9 0-1.3-.1-2.3-.4-3.5Z"
      />
    </svg>
  );
}

function LockIcon() {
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
      className="mt-0.5 shrink-0 text-[color:var(--muted-2)]"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
