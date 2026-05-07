/**
 * Copy and image paths for `/build-with-us/hackathon`.
 */

export const HACKATHON_HERO = {
  pill: "Hackathons",
  titleLines: ["Intensive collaboration.", "Open to everyone."] as const,
  description:
    "Time-boxed build events. Participants form teams, tackle a defined challenge, and produce a working prototype within a set timeframe.",
  ctaHref: "/contact",
  ctaLabel: "Register",
  floats: [
    {
      label: "Code",
      plane: "tr",
      className:
        "left-0 top-[26%] translate-x-[-8%] sm:left-[1%] sm:translate-x-0 md:top-[28%] lg:left-[-2%] lg:top-[30%]",
    },
    {
      label: "Innovation",
      plane: "tl",
      className:
        "right-0 top-[38%] translate-x-[6%] sm:right-[1%] sm:translate-x-0 md:top-[40%] lg:right-[-1%] lg:top-[42%]",
    },
    {
      label: "Design",
      plane: "tl",
      className:
        "right-[2%] top-[72%] sm:right-[4%] sm:top-[70%] md:top-[68%] lg:right-[2%] lg:top-[66%]",
    },
  ],
} as const;

export const HACKATHON_WHAT = {
  pill: "What it is",
  titleLines: ["Experience", "building the RIL", "way."] as const,
  paragraphs: [
    "Hackathons are how a lot of RIL community members get their start. Accessible, practical, and intense. They're designed to push you further than you'd go alone.",
    "They're not just for developers. The best teams are cross-functional, every hackathon needs people who can build, design, communicate, and think strategically.",
    "Fast, focused, and built to push you further than you'd go alone.",
  ],
} as const;

export const HACKATHON_STRUCTURE = {
  pill: "Structure",
  title: "The Hackathon Structure",
  steps: [
    {
      title: "Challenge Briefing",
      description:
        "Participants are provided with structured and clear briefing on problems to be solved, real constraints, and defined scope.",
    },
    {
      title: "Team Formation",
      description:
        "Teams are formed across disciplines. Developers, designers, researchers, communicators and strategist. The best teams are cross-functional.",
    },
    {
      title: "Mentorship",
      description:
        "Mentors are readily available throughout the build sprint and not just at the end, to give insights and provide structured guidance.",
    },
    {
      title: "Demo and Judging",
      description:
        "Participants/teams demo their build, covering the problem, solution proffered and relevance. Real feedback, real stakes.",
    },
    {
      title: "Prizes and Recognition",
      description:
        "Winners are recognized across categories with prizes and benefits, plus pathways into deeper programs for standout teams.",
    },
    {
      title: "Free to Enter",
      description:
        "Participating in the hackathon is free and comes at no cost. It is open to individuals of all skill levels, experience and backgrounds.",
    },
  ],
} as const;

export const HACKATHON_GALLERY_IMAGES = [
  "/assets/images/programs/workshops.jpg",
  "/assets/images/programs/demo-days.jpg",
  "/assets/images/programs/kids-code-club.jpg",
  "/assets/images/innovation/girltalk.png",
  "/assets/images/innovation/workshops2.png",

  "/assets/images/programs/demo-days.jpg",
] as const;

export const HACKATHON_WHO = {
  pill: "Who it is for",
  title: "You don't need to be a developer to compete.",
  subtitle: "Every challenge needs people who think differently.",
  steps: [
    {
      number: 1,
      title: "Developers",
      description:
        "Build the core. Write the code that makes the idea real within the sprint window. Under real pressure, with real constraints.",
    },
    {
      number: 2,
      title: "Designers",
      description:
        "Shape the experience. Make the product make sense for the people who'll use it without losing sight of what's buildable within the timeframe.",
    },
    {
      number: 3,
      title: "Researchers",
      description:
        "Define the problem clearly. Bring user understanding that stops teams from building the wrong thing for the right brief.",
    },
    {
      number: 4,
      title: "Communicators",
      description:
        "Tell the story. Every team needs someone who can present the work clearly, confidently, and compellingly under pressure.",
    },
  ],
} as const;

export const HACKATHON_REGISTER_CTA = {
  title: "Register for the next Hackathon.",
  description:
    "Register your interest and we'll be the first to reach you when it's confirmed.",
  ctaHref: "/contact",
  ctaLabel: "Register",
} as const;
