import type { WorkshopEvent } from "@/types/workshop-event";

/**
 * Workshops page copy + seed events.
 * Design: https://www.figma.com/design/N6Cetrjg5wPGociNXlBSer/RIL-Website-Redesign?node-id=307-2976
 *
 * Hero + tabs are page-local; events + steps are what you’ll likely hydrate from an API.
 */

export const WORKSHOPS_HERO = {
  label: "Workshops",
  titleLines: ["Monthly sessions for people", "building things."],
  description:
    "Focused, hands-on sessions on a specific tech, skill, or challenge, bringing experts and participants together to build.",
  ctaHref: "#workshop-events",
  ctaLabel: "Explore Events",
} as const;

/** Bento grid — hero-adjacent section (see Workshops Figma frame). */
export const WORKSHOPS_WHAT_IT_IS = {
  pill: "What it is",
  headline: "Monthly Practicals",
  body:
    "Mix of presentation, group work, and open discussion. All skill levels welcome. All sessions are free to attend.",
  /** Top-right / secondary imagery paths — swap via CMS later if needed */
  images: {
    topLandscapeSrc: "/assets/images/programs/workshops.jpg",
    topLandscapeAlt: "Workshop audience seated for a session",
    bottomLargeSrc: "/assets/images/innovation/workshops2.png",
    bottomLargeAlt: "Collaborative workshop at tables",
  },
  collaborative: {
    title: "Collaborative sessions",
    body:
      "Not a lecture. A collaborative session that produces something: new thinking, a prototype, a clearer direction, or a sharper understanding of a tool or concept.",
  },
  stats: {
    value: "30+",
    title: "Workshops and counting.",
    body:
      "Every session since 2019 has covered a different theme, from AI and product thinking to ecosystem building and inclusive tech.",
  },
} as const;

export const WORKSHOPS_PROGRAM_STEPS = [
  {
    title: "Choose a session that matches your goal",
    description:
      "Topics rotate across AI tooling, robotics foundations, web platforms, and career skills. Pick what you want to get unstuck on.",
  },
  {
    title: "Show up ready to build",
    description:
      "Bring your laptop and prerequisites listed for the session. We’ll share templates so you start from a clean baseline.",
  },
  {
    title: "Build alongside instructors",
    description:
      "Follow guided milestones, ask questions live, and debug with mentors who’ve shipped similar systems.",
  },
  {
    title: "Ship a checkpoint before you leave",
    description:
      "Each workshop ends with a demonstrable milestone—not a vague ‘we covered it.’ You’ll show what runs.",
  },
  {
    title: "Stay looped for follow-ons",
    description:
      "Session channels stay open for clarifications, and standout work can feed Demo Days or the Playground.",
  },
];

/** Unified events strip — matches Workshops / Events UI */
export const WORKSHOPS_EVENTS_CATALOG_HEADER = {
  sectionLabel: "Workshops/Events",
  title: "Upcoming and Past Events",
  emptyMessage: "No workshops match this filter yet.",
} as const;

export const WORKSHOP_DEFAULT_VENUE =
  "16B Ada George Road, Opposite Father's House, Port Harcourt, Nigeria";

export const WORKSHOP_CATEGORY_DEFAULT = "Workshop Series";

/**
 * Upcoming only — e.g. registration form dropdown.
 * From API: `events.filter((e) => e.status === "upcoming")`
 */
export const UPCOMING_WORKSHOP_EVENTS: WorkshopEvent[] = [
  {
    id: "ws_edge_ai_2026_06",
    title: "Edge AI prototyping lab",
    summary:
      "Deploy a tiny model pipeline on-device with telemetry you can inspect end-to-end.",
    startsAt: "2026-06-14T10:00:00.000Z",
    endsAt: "2026-06-14T14:00:00.000Z",
    dateLabel: "14th Jun. 2026",
    timeLabel: "10:00am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/workshops.jpg",
    imageAlt: "Participants collaborating during a technical workshop",
    status: "upcoming",
    href: "/contact",
  },
  {
    id: "ws_robotics_ctrl_2026_06",
    title: "Robotics controls crash course",
    summary:
      "Closed-loop basics: sensing, actuation, and tuning a simple controller on real hardware.",
    startsAt: "2026-06-21T09:30:00.000Z",
    endsAt: "2026-06-21T13:30:00.000Z",
    dateLabel: "21st Jun. 2026",
    timeLabel: "9:30am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/kids-code-club.jpg",
    imageAlt: "Hands-on robotics workshop",
    status: "upcoming",
    href: "/contact",
  },
  {
    id: "ws_agents_2026_07",
    title: "Building reliable agent workflows",
    summary:
      "Patterns for tool-calling, evaluation loops, and guardrails without melting your token budget.",
    startsAt: "2026-07-05T15:00:00.000Z",
    endsAt: "2026-07-05T18:30:00.000Z",
    dateLabel: "5th Jul. 2026",
    timeLabel: "3:00pm",
    location: "Online",
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/demo-days.jpg",
    imageAlt: "Presenter leading a workshop session",
    status: "upcoming",
    href: "/contact",
  },
];

export const PAST_WORKSHOP_EVENTS: WorkshopEvent[] = [
  {
    id: "ws_emerging_trends_2026_01",
    title: "Emerging Trends, Product Pathways & Opportunity Mapping",
    startsAt: "2026-01-30T10:00:00.000Z",
    endsAt: "2026-01-31T18:00:00.000Z",
    dateLabel: "30th - 31st Jan. 2026",
    timeLabel: "10:00am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/demo-days.jpg",
    imageAlt: "Workshop audience at RIL",
    status: "past",
    href: "/contact",
  },
  {
    id: "ws_modern_builder_2025_12",
    title: "The Modern Builder's Playbook",
    startsAt: "2025-12-20T10:00:00.000Z",
    endsAt: "2025-12-20T14:00:00.000Z",
    dateLabel: "20th Dec. 2025",
    timeLabel: "10:00am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/workshops.jpg",
    imageAlt: "Builders workshop session",
    status: "past",
    href: "/contact",
  },
  {
    id: "ws_building_smarter_2025_10",
    title: "Building Smarter: Innovating Responsibly in the Age of AI",
    startsAt: "2025-10-30T10:00:00.000Z",
    endsAt: "2025-10-31T18:00:00.000Z",
    dateLabel: "30th - 31st Oct. 2025",
    timeLabel: "10:00am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/innovation/girltalk.png",
    imageAlt: "Responsible AI workshop discussion",
    status: "past",
    href: "/contact",
  },
  {
    id: "ws_git_prod_2026_03",
    title: "Git workflows that survive teams",
    startsAt: "2026-03-08T10:00:00.000Z",
    endsAt: "2026-03-08T13:00:00.000Z",
    dateLabel: "8th Mar. 2026",
    timeLabel: "10:00am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/kids-code-club.jpg",
    imageAlt: "Collaborative workshop",
    status: "past",
    href: "/contact",
  },
  {
    id: "ws_llm_apps_2026_02",
    title: "LLM apps without the spaghetti",
    startsAt: "2026-02-22T14:00:00.000Z",
    endsAt: "2026-02-22T17:30:00.000Z",
    dateLabel: "22nd Feb. 2026",
    timeLabel: "2:00pm",
    location: "Online",
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/demo-days.jpg",
    imageAlt: "LLM workshop session",
    status: "past",
    href: "/contact",
  },
  {
    id: "ws_design_sys_2026_01",
    title: "Design systems for moving teams",
    startsAt: "2026-01-18T09:00:00.000Z",
    endsAt: "2026-01-18T12:30:00.000Z",
    dateLabel: "18th Jan. 2026",
    timeLabel: "9:00am",
    location: WORKSHOP_DEFAULT_VENUE,
    categoryLabel: WORKSHOP_CATEGORY_DEFAULT,
    imageSrc: "/assets/images/programs/workshops.jpg",
    imageAlt: "Design systems workshop",
    status: "past",
    href: "/contact",
  },
];

/** Merge order: upcoming soonest first, then past most recent first — swap in API response as needed */
export function mergeWorkshopEventsCatalog(
  upcoming: WorkshopEvent[],
  past: WorkshopEvent[],
): WorkshopEvent[] {
  const u = [...upcoming].sort(
    (a, b) => +new Date(a.startsAt) - +new Date(b.startsAt),
  );
  const p = [...past].sort(
    (a, b) => +new Date(b.startsAt) - +new Date(a.startsAt),
  );
  return [...u, ...p];
}

export const PAST_WORKSHOP_EVENTS_WITH_DETAILS: WorkshopEvent[] =
  PAST_WORKSHOP_EVENTS.map((event) => ({
    ...event,
    href: `/about/events/${event.id}`,
  }));

export const WORKSHOP_EVENTS_CATALOG = mergeWorkshopEventsCatalog(
  UPCOMING_WORKSHOP_EVENTS,
  PAST_WORKSHOP_EVENTS_WITH_DETAILS,
);

export function getWorkshopEventById(id: string): WorkshopEvent | undefined {
  return WORKSHOP_EVENTS_CATALOG.find((event) => event.id === id);
}

export function getRelatedPastWorkshopEvents(
  currentId: string,
  limit = 3,
): WorkshopEvent[] {
  return PAST_WORKSHOP_EVENTS_WITH_DETAILS.filter((event) => event.id !== currentId).slice(
    0,
    limit,
  );
}

export function getWorkshopEventsSeed() {
  return {
    upcoming: UPCOMING_WORKSHOP_EVENTS,
    past: PAST_WORKSHOP_EVENTS,
    catalog: WORKSHOP_EVENTS_CATALOG,
  };
}
