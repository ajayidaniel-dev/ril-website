/**
 * Copy and assets for `/build-with-us/membership`.
 */

export const MEMBERSHIP_HERO = {
  pill: "Membership",
  titleLines: ["The door is open.", "Walk through it."] as const,
  description:
    "Open to everyone. If you're curious about technology and what RIL is building, you're already eligible.",
  ctaHref: "#membership-join",
  ctaLabel: "Join the Community",
} as const;

export const MEMBERSHIP_WHAT_MEANS = {
  pill: "What it Means",
  heading: "Community First",
  lead: "More than access. A network that works for you.",
  paragraphs: [
    "Community membership is open to everyone. No application. No prerequisites. If you're curious about technology, innovation, or what RIL is building, you're already eligible to join.",
    "As a member, you get access to all open events, workshops, and the RIL network. The community is the infrastructure. The people you meet here are the ones who will refer you, hire you, and build with you.",
  ],
} as const;

export const MEMBERSHIP_WHAT_YOU_GET = {
  pill: "What You'll Get",
  title: "More than Membership.",
  subtitle:
    "A thriving ecosystem designed to help you learn, build, and grow.",
  steps: [
    {
      number: 1,
      title: "Community and Network",
      description:
        "Become part of a growing network of 200+ builders, designers, and technologists, opening doors to meaningful connections and collaborations.",
    },
    {
      number: 2,
      title: "Programs and Opportunities",
      description:
        "Stay ahead with early access to bootcamps, hackathons, cohorts, and curated opportunities designed to accelerate your growth.",
    },
    {
      number: 3,
      title: "Collaboration Spaces",
      description:
        "Participate in hands-on workshops and gain access to lab spaces and collaborative environments built for experimentation and creation.",
    },
    {
      number: 4,
      title: "Visibility and Career Growth",
      description:
        "Build your presence within the ecosystem, showcase your profile, and get priority consideration for jobs, gigs, and project opportunities.",
    },
    {
      number: 5,
      title: "Exclusive Access",
      description:
        "Unlock members-only benefits including private mentor sessions, community channels, and valuable resources to support your journey.",
    },
  ],
} as const;

export const MEMBERSHIP_GALLERY_IMAGES = [
  "/assets/images/buildWithUs/image10.png",
  "/assets/images/buildWithUs/image11.png",
  "/assets/images/buildWithUs/image12.png",
  "/assets/images/buildWithUs/image13.png",
  "/assets/images/buildWithUs/image14.png",
  "/assets/images/buildWithUs/image15.png",

] as const;

export const MEMBERSHIP_HOW = {
  pill: "How it Works",
  title: "From your first session to active membership.",
  subtitle:
    "The process is simple. Show up, engage, and membership follows naturally.",
  steps: [
    {
      title: "Register as a Member",
      description:
        "Fill in the form below. No application, no vetting. Just your name, email, and what draws you to RIL. You're in immediately.",
    },
    {
      title: "Attend your First Event or Workshop",
      description:
        "Come to a workshop, a demo day, or any community session. It is an opportunity to meet people and understand what RIL is building.",
    },
    {
      title: "Keep Showing Up",
      description:
        "Attend three events within 60 days. That's the only requirement. Active membership is earned through presence, not paperwork.",
    },
    {
      title: "Unlock Active Membership",
      description:
        "You automatically move into active membership, opening lab space, competitive programs, mentorship, and the talent network.",
    },
    {
      title: "Get Connected to Opportunities",
      description:
        "Active members are the first people we think of when jobs, freelance gigs, contracts, and collaborations come through the RIL ecosystem.",
    },
  ],
} as const;

export const MEMBERSHIP_JOIN_PANEL = {
  pill: "Be Part",
  title: "Start today! Join the community.",
  description:
    "Fill in the form and you're a member immediately. The first step is just showing up.",
} as const;

export const MEMBERSHIP_BACKGROUND_OPTIONS = [
  "Developer / Engineer",
  "Designer",
  "Researcher / Data",
  "Product / Strategy",
  "Communications / Media",
  "Student / Exploring",
  "Other",
] as const;
