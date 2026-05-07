/**
 * Copy and assets for `/ecosystem`.
 */

export const ECOSYSTEM_HERO = {
  pill: "Ecosystem",
  title: "The lab is just the beginning. This is bigger.",
  description:
    "A network of builders and a system that watches your growth and connects you to real opportunities.",
  ctaHref: "/build-with-us/lab-space",
  ctaLabel: "Join the Lab",
} as const;

export const ECOSYSTEM_STATS = [
  { value: "200+", label: "Community\nMembers" },
  { value: "25+", label: "Placed\nGlobally" },
  { value: "15+", label: "Projects\nShipped" },
] as const;

export const ECOSYSTEM_COMMUNITY_NETWORK = {
  pill: "Community Network",
  titleLines: ["You're joining a network."] as const,
  darkSubtext:
    "You're not just joining a lab. The people you meet here become your network.",
  paragraphs: [
    "When you walk into RIL, you're not walking into a building, you're walking into a room of people who are building things. And because you're all in the same space, working on real problems, those people naturally become your connections.",
    "The person sitting next to you today might co-found something with you next year. The engineer who critiques your project at Demo Day might refer you for a contract six months later. The founder who uses the free space might hire you when they're ready to grow their team.",
    "That's what the Community Network is, not just a directory or a mailing list. It's the web of real relationships that forms when people build things together in the same place.",
  ],
} as const;

export const ECOSYSTEM_GALLERY_IMAGES = [
  "/assets/images/buildWithUs/image4.png",
  "/assets/images/buildWithUs/image5.png",
  "/assets/images/buildWithUs/image6.png",
  "/assets/images/buildWithUs/image7.png",
  "/assets/images/buildWithUs/image8.png",
  "/assets/images/buildWithUs/image9.png",
] as const;

export const ECOSYSTEM_THE_NETWORK = {
  pill: "The Network",
  title: "Every program is a door into the community.",
  ctaHref: "/build-with-us/lab-space",
  ctaLabel: "Join the Lab",
  steps: [
    {
      number: 1,
      title: "Memberships",
      description:
        "Regular access to the space, the people, and the programs",
    },
    {
      number: 2,
      title: "Lab Space",
      description:
        "Come in to work and naturally meet the people around you",
    },
    {
      number: 3,
      title: "Hackathons",
      description:
        "The fastest way to build real relationships under real pressure",
    },
    {
      number: 4,
      title: "Collaborate",
      description:
        "Work alongside others on real projects with real stakes",
    },
    {
      number: 5,
      title: "Events",
      description:
        "Meetups, talks, and demo days that bring the community together",
    },
    {
      number: 6,
      title: "Workshops",
      description:
        "Learn in the same room as people who are at the same point as you",
    },
  ],
} as const;

export const ECOSYSTEM_INNOVATION_PIPELINE = {
  pill: "Innovation Pipeline",
  titleLines: [
    "Ideas built here",
    "go further than",
    "the lab.",
  ] as const,
  paragraphs: [
    "The pipeline is what happens when you actually join and start building.",
    "The lab provides the structure, the space, the sprints, the demos, the community feedback, and the pipeline takes the strongest work outward into the world.",
    "From Playground to partnerships to external opportunities, the path is laid out. You just have to show up and build something worth putting on it.",
  ],
} as const;

export const ECOSYSTEM_PIPELINE_HOW = {
  pill: "The Pipeline",
  title: "How it Works",
  ctaHref: "/innovation/playground",
  ctaLabel: "See What's Shipped",
  steps: [
    {
      title: "Bring or Collaborate on an Idea",
      description:
        "Walk in with an idea or plug into one already in motion. Through programs, hackathons, or the lab, ideas quickly find the right people.",
    },
    {
      title: "Build with Structure and Speed",
      description:
        "With space, tools, mentors, and a builder community, projects move faster driven by sprints, feedback, and clear deadlines.",
    },
    {
      title: "Showcase at the Demo Day",
      description:
        "Every cycle gets presented during the Demo Day where projects are presented, tested, and connected to the right audience.",
    },
    {
      title: "Ship to the Playground",
      description:
        "Excellent projects get shipped to the RIL Playground open, visible, and ready for others to use or build on.",
    },
    {
      title: "Scale Beyond the Lab",
      description:
        "Projects with real and solid potentials get linked to partners, investors, and collaborators to take them further.",
    },
  ],
} as const;

export const ECOSYSTEM_TALENT_DEVELOPMENT = {
  pill: "Talent Development",
  titleLines: ["What you build puts you on the radar."] as const,
  paragraphs: [
    "RIL is not a job board. We don't post listings and wait for CVs.",
    "When a company, partner, or organisation approaches us looking for someone, we already know who to recommend. Because we've watched them build.",
    "Your presence in the lab, your projects on the Playground, your work in programs and hackathons, that's your living track record. It's what gets you the call.",
    "For companies and organisations looking for talent, we're your direct line to builders who've already been tested in a real environment.",
  ],
} as const;

export const ECOSYSTEM_TALENTS = {
  pill: "Talents",
  titleLines: ["Build.", "Get seen.", "Get called."] as const,
  description:
    "Build your work, we make it visible and opportunities follow.",
  ctaHref: "/build-with-us/lab-space",
  ctaLabel: "Join the Lab",
  cards: [
    {
      title: "Your Work is Visible",
      description:
        "Every project adds to your track record at RIL. When opportunities come in, we're looking at what you've actually built and shipped.",
    },
    {
      title: "We Refer, You Don't Chase",
      description:
        "Partners come to us for talent. We already know who fits, so instead of applying endlessly, you get called when there's a match.",
    },
    {
      title: "Growth You Can Prove",
      description:
        "The community builds your skills. And because it all happens inside RIL, your growth is documented and trusted when we recommend you.",
    },
  ],
} as const;

export const ECOSYSTEM_CTA = {
  titleLines: ["The ecosystem is open.", "Come be part of it."] as const,
  description: "The community builds around you when you show up.",
  ctaHref: "/build-with-us/lab-space",
  ctaLabel: "Join the Lab",
} as const;
