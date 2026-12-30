# Kanopy Project Search

A small Next.js + TypeScript app for the Kanopy team to sign in with Google and
search a curated list of government and software projects. Access is restricted
to a server-side email allowlist — no database required.

## Features

- Google sign-in via **Auth.js (NextAuth v5)**.
- Access only when Google reports `email_verified: true` **and** the email is in
  the `ALLOWED_EMAILS` environment variable. The check runs on the server in
  the sign-in callback, on every protected page, and on every API route that
  returns project data.
- Search across 10 fictional projects (5 Government + 5 Software) with filters,
  a clear "no matches" empty state, and an "access denied" state.
- Each result links to its own detail page at `/projects/[id]`.
- Simple, responsive UI built with Tailwind. No database — sample data lives in
  `lib/projects.ts`.

## Project structure

```
auth.ts                        Auth.js config + allowlist helper
middleware.ts                  Edge gate — redirects unauthenticated users
app/
  page.tsx                     Redirects based on session
  signin/page.tsx              Google sign-in button + access-denied banner
  search/page.tsx              Protected search page (server)
  search/SearchClient.tsx      Client-side filter + grid
  projects/[id]/page.tsx       Protected project detail page
  api/auth/[...nextauth]/      Auth.js handlers
  api/projects/                Protected JSON endpoints
  not-found.tsx                404 for missing project IDs
components/Nav.tsx             Top nav with sign-out
lib/projects.ts                Sample project data + search helper
```

## Prerequisites

- Node.js 20+ (this project was scaffolded with Node 24).
- A Google OAuth client (client ID + secret).

## 1. Install dependencies

```bash
npm install
```

## 2. Create a Google OAuth client

1. Open <https://console.cloud.google.com/apis/credentials>.
2. **Create credentials → OAuth client ID → Web application**.
3. Add an authorized redirect URI:
   `http://localhost:3000/api/auth/callback/google`
4. Copy the generated **Client ID** and **Client secret**.

## 3. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env.local
```

Required values:

| Variable             | What it is                                                              |
| -------------------- | ----------------------------------------------------------------------- |
| `AUTH_SECRET`        | Random 32-byte string. Generate with `npx auth secret`.                 |
| `AUTH_GOOGLE_ID`     | OAuth client ID from step 2.                                            |
| `AUTH_GOOGLE_SECRET` | OAuth client secret from step 2.                                        |
| `ALLOWED_EMAILS`     | Comma-separated list of Google emails allowed to sign in (lowercase).   |

Example:

```env
AUTH_SECRET=generated-with-npx-auth-secret
AUTH_GOOGLE_ID=1234567890-abc.apps.googleusercontent.com
AUTH_GOOGLE_SECRET=GOCSPX-your-secret
ALLOWED_EMAILS=alice@kanopy.example,bob@kanopy.example
```

## 4. Run locally

```bash
npm run dev
```

Open <http://localhost:3000>. You'll be redirected to `/signin`. After signing
in with an allowlisted Google account you'll land on `/search`.

## Where the access check runs

| Where                      | What it does                                                |
| -------------------------- | ----------------------------------------------------------- |
| `auth.ts` → `signIn()` cb  | Rejects the OAuth flow unless `email_verified` **and** on `ALLOWED_EMAILS`. No session is ever created for a disallowed email. |
| `middleware.ts`            | Redirects any unauthenticated request for a protected route to `/signin`. |
| `app/search/page.tsx`      | Server component re-checks `auth()` and `isEmailAllowed()` on every render. |
| `app/projects/[id]/page.tsx` | Same server-side check as the search page.                |
| `app/api/projects/*`       | Returns `403` with `{"error": "Access denied"}` for any non-allowlisted request. |

If someone outside the allowlist attempts to sign in, Auth.js redirects them to
`/signin?error=AccessDenied` where a clear access-denied banner is shown.

## Scripts

```bash
npm run dev     # start dev server at http://localhost:3000
npm run build   # production build
npm start       # run production build
npm run lint    # eslint
```

## Changing the sample data

Edit `lib/projects.ts`. Each project has `id`, `title`, `organization`,
`category` (`Government` | `Software`), `status`, and `description`.
