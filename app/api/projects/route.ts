import { NextResponse } from "next/server";
import { auth, isEmailAllowed } from "@/auth";
import { projects, searchProjects, type ProjectCategory } from "@/lib/projects";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user || !isEmailAllowed(session.user.email)) {
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category");
  const category: ProjectCategory | "All" =
    categoryParam === "Government" || categoryParam === "Software"
      ? categoryParam
      : "All";

  const results = q || category !== "All"
    ? searchProjects(q, category)
    : projects;

  return NextResponse.json({ results });
}
