/**
 * Kids Code Club (KCC) — page copy and assets.
 */

export const KIDS_CODE_CLUB_HERO = {
  label: "Kids Code Club",
  titleLines: ["Start them early.", "Start them the right way."],
  description:
    "For young people aged 8–16. About learning to think, breaking problems down, and building things step by step.",
  ctaHref: "#kids-code-club-enrol",
  ctaLabel: "Enrol Your Child",
} as const;

export const KIDS_CODE_CLUB_WHO_ITS_FOR = {
  pill: "Who it's for",
  title: "Get your child on the right career path",
  body:
    "Our goal is to provide a fun, rewarding and personalized learning experience for future tech experts.",
  steps: [
    {
      title: "Technology education",
      description:
        "We believe children are ready for the future, so KCC makes learning fun through play and projects that teach them how to think, solve problems, and build with confidence.",
    },
    {
      title: "Eligibility",
      bullets: [
        "Tech enthusiast: Interest in technology and creative problem-solving.",
        "Access to a device: Laptop or tablet",
        "Ages 8–16",
      ],
    },
  ],
} as const;

export const KIDS_CODE_CLUB_CURRICULUM = {
  pill: "The Curriculum",
  title: "What children will actually learn.",
  body:
    "Children leave each cycle able to apply what they've learned independently.",
  modules: [
    {
      title: "Computational thinking",
      description:
        "The ability to break a problem into parts, find patterns, and build a logical sequence of steps. This is the foundation and it's useful in every discipline.",
    },
    {
      title: "Intro to programming via creative projects",
      description:
        "Children learn their first coding skills through games, animations, and interactive projects, making learning fun and meaningful.",
    },
    {
      title: "Collaboration and communication",
      description:
        "KCC is a group experience. Children work in teams, present their projects, and learn how to explain technical ideas to non-technical people.",
    },
    {
      title: "Understanding how technology works",
      description:
        "Children learn not just to use technology, but how it works and how they can build it too. So they see themselves as creators, not just users.",
    },
    {
      title: "Presenting their work",
      description:
        "At the end of each cycle, children present their projects, building confidence, communication, and pride in their work.",
    },
  ],
} as const;

export const KIDS_CODE_CLUB_WHAT_IT_IS = {
  pill: "What it is",
  headline: "Kids Code Club (KCC)",
  body:
    "Kids with interest in technology, creative problem solving and commitment to attend all sessions.",
  images: {
    topLandscapeSrc: "/assets/images/programs/kids-code-club.jpg",
    topLandscapeAlt: "Mentor and children learning with laptops at a table",
    bottomLargeSrc: "/assets/images/innovation/kids2.png",
    bottomLargeAlt: "Children and mentor collaborating on a coding activity",
  },
  ageRange: {
    value: "8–16",
    title: "Age Range",
    body:
      "KCC is designed for young people aged 8 to 16. No prior experience required at any age.",
  },
  experience: {
    value: "Zero",
    title: "Experience Required",
    body:
      "They don't need to know anything about code, or technology. We start from the beginning, every time.",
  },
} as const;

export const KIDS_CODE_CLUB_PARENTS_FAQ = {
  pill: "For Parents",
  title: "Questions parents usually ask.",
  subtitle:
    "Here are the answers to what most parents ask before they get there.",
  items: [
    {
      question: "Do they need any coding experience?",
      answer:
        "No. KCC starts from the very beginning. Whether your child has never touched a computer or already spends hours on one, we meet them where they are.",
    },
    {
      question: "What device do they need?",
      answer:
        "A laptop or tablet with internet access. We'll send a full list of requirements before the cycle begins. If access to a device is a barrier, reach out, we want to find a way to make it work.",
    },
    {
      question: "How long is a KCC cycle?",
      answer:
        "Each cycle runs over several weeks with regular sessions. We'll share the full schedule during the enrolment process.",
    },
    {
      question: "Are sessions in person or online?",
      answer:
        "Primarily in-person at the RIL lab. We'll communicate any changes to the format before the cycle begins.",
    },
    {
      question: "What will my child actually make?",
      answer:
        "It depends on the cycle theme, but typically a game, an interactive animation, or a simple app they can show their friends and family. At the end of the cycle, they present their project to an audience.",
    },
    {
      question: "Can parents attend sessions?",
      answer:
        "Parents are welcome to the orientation session and the final presentation. Day-to-day sessions are for the children, part of the program is giving them independent ownership of their work.",
    },
  ],
} as const;

export type KidsCodeClubParentsFaqContent = typeof KIDS_CODE_CLUB_PARENTS_FAQ;

export const KIDS_CODE_CLUB_ENROL_PANEL = {
  pill: "Enrolment Open",
  title: "Enrol your child in Kids Code Club.",
  description:
    "Fill in the form and we'll confirm your child's place, and send the full schedule.",
} as const;
