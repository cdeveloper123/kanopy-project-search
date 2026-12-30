export type ProjectCategory = "Government" | "Software";
export type ProjectStatus =
  | "Planning"
  | "In Progress"
  | "In Review"
  | "Launched"
  | "On Hold";

export type Milestone = {
  label: string;
  date: string;
  done: boolean;
};

export type Project = {
  id: string;
  title: string;
  organization: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  description: string;
  location: string;
  startDate: string;
  targetDate: string;
  lastUpdated: string;
  teamSize: number;
  leads: string[];
  stack: string[];
  milestones: Milestone[];
  impact: string;
};

export const projects: Project[] = [
  {
    id: "va-benefits-portal",
    title: "Federal Benefits Portal Modernization",
    organization: "U.S. Department of Veterans Affairs",
    category: "Government",
    status: "In Progress",
    summary:
      "Rebuilds the legacy benefits claims portal on a modern service-oriented architecture, cutting disability claim filing from 42 minutes to under 8.",
    description:
      "A multi-year modernization of the primary online portal veterans use to file disability, education, and healthcare benefit claims. The existing system is a tangle of mainframe-era batch jobs and 32 separate intake forms; the new portal consolidates intake into a guided conversational flow, auto-fills from DoD service records where available, and hands claims to the back-office adjudication system via an event stream rather than nightly file drops. The project also replaces an inaccessible PDF-based evidence upload with a Section 508 compliant uploader that supports mobile capture and automatic OCR for common document types.",
    location: "Washington, D.C. · Remote-first team",
    startDate: "Mar 2024",
    targetDate: "Sep 2026",
    lastUpdated: "Dec 18, 2026",
    teamSize: 34,
    leads: ["Priya Natarajan (PM)", "Marcus Hale (Eng Lead)", "Dawn Oyelowo (UX Lead)"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Kafka", "Terraform", "USWDS"],
    milestones: [
      { label: "Discovery & research sprint", date: "Apr 2024", done: true },
      { label: "Accessibility audit baseline", date: "Jul 2024", done: true },
      { label: "Claims intake MVP (internal)", date: "Feb 2025", done: true },
      { label: "Pilot with 3 regional offices", date: "Aug 2026", done: false },
      { label: "National rollout", date: "Sep 2026", done: false },
    ],
    impact:
      "Projected to shorten the median time-to-file from 42 min to under 8 min and eliminate ~2.1M annual paper filings. Every flow verified against WCAG 2.2 AA.",
  },
  {
    id: "ca-dmv-online",
    title: "Statewide DMV Online Services",
    organization: "California Department of Motor Vehicles",
    category: "Government",
    status: "Launched",
    summary:
      "A unified portal letting California residents renew licenses, transfer titles, and schedule road tests fully online.",
    description:
      "Consolidates seven legacy DMV e-service sites into a single resident-facing portal backed by a shared identity service. Residents authenticate once with a verified ID.me credential and gain access to license renewal, vehicle registration, title transfer, appointment booking, and REAL ID upgrades without re-entering personal data. On the back end, the project introduces a canonical resident record that de-duplicates across the historical silos — resolving an estimated 3.4M duplicate records accumulated since 1998.",
    location: "Sacramento, CA",
    startDate: "Jan 2022",
    targetDate: "Nov 2025",
    lastUpdated: "Nov 29, 2026",
    teamSize: 61,
    leads: ["Elena Martinez (Program Director)", "Theo Nguyen (CTO, DMV Digital)"],
    stack: ["React", "TypeScript", "Go", "AWS", "DynamoDB", "ID.me"],
    milestones: [
      { label: "Identity service live", date: "Jun 2023", done: true },
      { label: "License renewal migrated", date: "Feb 2024", done: true },
      { label: "Title transfer migrated", date: "Nov 2024", done: true },
      { label: "Appointment booking unified", date: "May 2025", done: true },
      { label: "Legacy portals decommissioned", date: "Nov 2025", done: true },
    ],
    impact:
      "72% of previously office-only transactions now self-service online. Average wait time at field offices dropped 38% year-over-year.",
  },
  {
    id: "or-wildfire-ops",
    title: "Wildfire Response Coordination Platform",
    organization: "Oregon Office of Emergency Management",
    category: "Government",
    status: "In Review",
    summary:
      "Realtime incident map and resource-allocation tool used by county dispatchers during fire season.",
    description:
      "During active fire season, county dispatchers coordinate dozens of agencies, air tankers, hand crews, and evacuation zones using a mix of radio, spreadsheets, and faxed mutual-aid requests. This platform brings all of that into one operator console: satellite hotspot feeds from NOAA GOES-R, live crew GPS, mutual-aid request routing with signature capture, air-quality sensor overlays, and an evacuation-zone editor that publishes to Everbridge and AlertSense in one action. Field crews use a low-bandwidth mobile view that works over satellite modems.",
    location: "Salem, OR · 36 county dispatch centers",
    startDate: "May 2025",
    targetDate: "Jun 2027",
    lastUpdated: "Dec 11, 2026",
    teamSize: 22,
    leads: ["Rae Ostendorf (Program Lead)", "Jameel Khoury (Field Ops Liaison)"],
    stack: ["Next.js", "MapLibre GL", "PostGIS", "Redis Streams", "Python", "Kubernetes"],
    milestones: [
      { label: "Needs assessment with 12 counties", date: "Sep 2025", done: true },
      { label: "Hotspot feed + evacuation editor beta", date: "Apr 2026", done: true },
      { label: "Mutual-aid routing live", date: "Nov 2026", done: true },
      { label: "Statewide tabletop exercise", date: "Mar 2027", done: false },
      { label: "Fire-season deployment", date: "Jun 2027", done: false },
    ],
    impact:
      "Shaves roughly 14 minutes off the median mutual-aid turnaround in simulations — the difference between containing a fire at 10 acres vs 80.",
  },
  {
    id: "census-viz-hub",
    title: "Census Data Visualization Hub",
    organization: "U.S. Census Bureau",
    category: "Government",
    status: "Planning",
    summary:
      "An open data product for journalists, researchers, and local officials to explore decennial and ACS data without SQL.",
    description:
      "The Census Bureau publishes a trove of data that is nearly unusable without a statistician. This hub offers a geo-aware query builder over curated data cubes (population, housing, commute, income), embeddable charts for newsrooms, and a public API with generous rate limits. A core design principle: every visualization links back to the exact ACS table and vintage so journalists can cite it with confidence. The first release targets county-level data; tract-level ships in phase two.",
    location: "Suitland, MD · Distributed team",
    startDate: "Oct 2026",
    targetDate: "Oct 2027",
    lastUpdated: "Dec 22, 2026",
    teamSize: 11,
    leads: ["Dr. Noor Al-Rashidi (Principal Statistician)", "Henry Oduya (Product)"],
    stack: ["Next.js", "D3", "DuckDB", "Parquet", "FastAPI"],
    milestones: [
      { label: "Stakeholder interviews with 20 newsrooms", date: "Jan 2027", done: false },
      { label: "Data cube v1 published", date: "May 2027", done: false },
      { label: "Public beta launch", date: "Oct 2027", done: false },
    ],
    impact:
      "Aims to collapse a 3–5 day data journalism workflow (download → clean → chart → cite) into under 10 minutes for the top 25 common questions.",
  },
  {
    id: "austin-permits",
    title: "Municipal Permit Tracking System",
    organization: "City of Austin, Texas",
    category: "Government",
    status: "In Progress",
    summary:
      "Replaces a paper-and-email permit workflow with an online tracker featuring SLAs and inspection scheduling.",
    description:
      "Austin's Development Services department issues building, electrical, plumbing, and site-work permits through a mix of email, phone, and a 2008-vintage web form that doesn't accept attachments over 4 MB. This project replaces the workflow with an online tracker: contractors and homeowners submit plans, pay fees, and watch inspection status move through the review pipeline with published SLAs for each stage. Inspectors capture findings on a mobile app with photo attachments and voice-to-text notes. All permit records are published to the city's open-data portal within 24 hours.",
    location: "Austin, TX",
    startDate: "Jun 2025",
    targetDate: "Mar 2027",
    lastUpdated: "Dec 20, 2026",
    teamSize: 19,
    leads: ["Carmen Diaz (Project Manager)", "Will Takahashi (Inspections Liaison)"],
    stack: ["Remix", "Rails", "PostgreSQL", "AWS S3", "Stripe"],
    milestones: [
      { label: "Residential permits live", date: "Mar 2026", done: true },
      { label: "Inspector mobile app live", date: "Oct 2026", done: true },
      { label: "Commercial permits migrated", date: "Jul 2027", done: false },
      { label: "Legacy portal shutdown", date: "Oct 2027", done: false },
    ],
    impact:
      "Median residential permit turnaround dropped from 18 to 9 business days. Contractor NPS moved from -4 to +41 in six months.",
  },
  {
    id: "kanopy-design-system",
    title: "Open Source Design System",
    organization: "Kanopy Labs",
    category: "Software",
    status: "Launched",
    summary:
      "A themeable component library and design-tokens pipeline shared across every internal Kanopy product.",
    description:
      "Kanopy's internal apps had drifted into seven different button components, four modal patterns, and no shared source of truth for color, type, or spacing. The design system is a single component library distributed on npm, backed by a design-tokens pipeline that generates CSS, iOS, and Android token files from one Figma source. Each component ships with a Storybook entry, axe-core accessibility tests, and visual regression coverage. The team runs a weekly office hour and a monthly API-change RFC process.",
    location: "Remote · Design-first team",
    startDate: "Sep 2023",
    targetDate: "Ongoing (v2.0 shipped Oct 2026)",
    lastUpdated: "Dec 15, 2026",
    teamSize: 7,
    leads: ["Jordan Peña (Design Systems Lead)", "Ravi Mittal (Platform Eng)"],
    stack: ["React", "TypeScript", "Vite", "Storybook", "Style Dictionary", "axe-core"],
    milestones: [
      { label: "v1.0 — first 24 components", date: "May 2024", done: true },
      { label: "Dark theme + tokens overhaul", date: "Mar 2025", done: true },
      { label: "v2.0 — new form primitives", date: "Oct 2026", done: true },
      { label: "Mobile tokens (iOS/Android)", date: "Mar 2027", done: false },
    ],
    impact:
      "Adopted by 14 of 16 internal products. Reduced new-screen build time ~40% and eliminated three categories of accessibility regressions.",
  },
  {
    id: "dev-onboarding-platform",
    title: "Developer Onboarding Platform",
    organization: "Northstar Engineering Group",
    category: "Software",
    status: "In Progress",
    summary:
      "Turns the first week on a new team into a self-service experience: provisioned repos, devcontainers, and a guided first-PR checklist.",
    description:
      "New engineers at Northstar used to spend 4-6 days collecting access, setting up laptops, and finding someone to pair with to merge their first PR. This platform runs onboarding as a product: on day one, a new hire's laptop auto-provisions a working devcontainer for their team's primary service, their access requests are pre-filed, and a guided path walks them through \"ship your first meaningful PR.\" Managers get a dashboard of where each new hire is on the checklist and which friction points are appearing repeatedly.",
    location: "Chicago, IL · 60% remote",
    startDate: "Feb 2026",
    targetDate: "Aug 2027",
    lastUpdated: "Dec 19, 2026",
    teamSize: 9,
    leads: ["Aisha Boateng (Engineering Enablement Lead)", "Tomás Herrera (Platform Eng)"],
    stack: ["Next.js", "GitHub Apps", "Dagger", "Okta SCIM", "Temporal"],
    milestones: [
      { label: "Pilot with Platform team", date: "Jun 2026", done: true },
      { label: "Devcontainer catalog v1", date: "Nov 2026", done: true },
      { label: "First-PR path for 10 teams", date: "Apr 2027", done: false },
      { label: "Company-wide rollout", date: "Aug 2027", done: false },
    ],
    impact:
      "Median time-to-first-merged-PR dropped from 11 days to 3 days in the pilot cohort; manager time saved estimated at 6 hrs per new hire.",
  },
  {
    id: "collab-sdk",
    title: "Real-time Collaboration SDK",
    organization: "Figmentum",
    category: "Software",
    status: "In Review",
    summary:
      "A CRDT-based SDK for adding multiplayer editing to any text, canvas, or form UI with a 12 KB client runtime.",
    description:
      "Figmentum's SDK lets product teams drop multiplayer editing into existing apps without rewriting their data model. It handles presence, cursors, offline merge, and conflict resolution via a CRDT engine designed for the common case of structured documents with many small fields. The SDK ships with React, Vue, and vanilla-JS bindings and a hosted backend tier that scales horizontally per document. The team is wrapping a security review ahead of general availability.",
    location: "Brooklyn, NY · Hybrid",
    startDate: "Aug 2025",
    targetDate: "Feb 2027",
    lastUpdated: "Dec 14, 2026",
    teamSize: 14,
    leads: ["Maya Ellington (Product)", "Hiroshi Tanaka (CRDT Lead)"],
    stack: ["Rust", "WebAssembly", "TypeScript", "WebSockets", "FoundationDB"],
    milestones: [
      { label: "Internal alpha", date: "Mar 2026", done: true },
      { label: "Design-partner beta (6 companies)", date: "Sep 2026", done: true },
      { label: "Security audit complete", date: "Jan 2027", done: false },
      { label: "General availability", date: "Feb 2027", done: false },
    ],
    impact:
      "Design-partner apps reported ~90% of integration code could be deleted. Median sync latency across continents stays under 180 ms.",
  },
  {
    id: "ai-code-review",
    title: "AI Code Review Assistant",
    organization: "Sourcegrove",
    category: "Software",
    status: "Planning",
    summary:
      "A pull-request bot that flags likely bugs, surfaces similar past incidents, and proposes patches with citations.",
    description:
      "Rather than one more noisy linter comment, this bot takes a repository-aware view: it compares the PR against the last two years of merged diffs, open incidents, and runbook content, and surfaces \"this looks like the shape of the bug that caused incident INC-4821.\" Patches are proposed with citations to the exact prior commits that influenced the suggestion. Opt-in per repository, with a kill switch for any team that wants to pause the bot during sensitive work.",
    location: "Remote · European timezones",
    startDate: "Jan 2027",
    targetDate: "Dec 2027",
    lastUpdated: "Dec 23, 2026",
    teamSize: 6,
    leads: ["Lena Vogt (Founding Engineer)", "Samuel Okafor (Research Lead)"],
    stack: ["Python", "TypeScript", "LangGraph", "PostgreSQL", "pgvector", "Modal"],
    milestones: [
      { label: "Prototype on internal repos", date: "Mar 2027", done: false },
      { label: "Design-partner program opens", date: "Jun 2027", done: false },
      { label: "Public beta", date: "Dec 2027", done: false },
    ],
    impact:
      "Early internal prototype caught 7 of 11 seeded regressions in a replay of last year's incidents. False-positive rate target: <1 noisy comment per PR.",
  },
  {
    id: "cross-platform-build",
    title: "Cross-platform Build Toolchain",
    organization: "Verdant Open Source",
    category: "Software",
    status: "On Hold",
    summary:
      "An incremental build runner producing deterministic artifacts across macOS, Linux, and Windows.",
    description:
      "A content-addressed, incremental build runner that treats compilers, linkers, and even test runners as pure functions of their inputs. Builds are deterministic enough to share a cache across CI machines and developer laptops, cutting the median rebuild for a 1.5M-line monorepo from 14 minutes to under 45 seconds. The project is currently paused: the maintainers are evaluating a merge with an upstream project (Buck2) rather than diverging the ecosystem further, and will revisit scope after that conversation lands in Q1.",
    location: "Distributed OSS contributors",
    startDate: "Nov 2024",
    targetDate: "Paused — reassessing Q1 2027",
    lastUpdated: "Nov 2, 2026",
    teamSize: 4,
    leads: ["Ingrid Sørensen (Maintainer)", "Diego Carvalho (Co-maintainer)"],
    stack: ["Rust", "BLAKE3", "gRPC", "Nix"],
    milestones: [
      { label: "v0.1 — macOS + Linux local caches", date: "Jun 2025", done: true },
      { label: "Windows support", date: "Jan 2026", done: true },
      { label: "Remote cache protocol RFC", date: "Sep 2026", done: true },
      { label: "Decision: merge with Buck2 or diverge", date: "Mar 2027", done: false },
    ],
    impact:
      "Benchmarked ~18x faster warm rebuilds on the reference monorepo. Project is community-funded with 320+ monthly sponsors.",
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function searchProjects(
  query: string,
  category: ProjectCategory | "All",
): Project[] {
  const q = query.trim().toLowerCase();
  return projects.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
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
}
