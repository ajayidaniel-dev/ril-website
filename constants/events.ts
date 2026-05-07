/**
 * Copy for `/about/events` — Events & Programs.
 * Design reference: RIL Website Redesign (Events frame).
 */

export const EVENTS_HERO = {
  pill: "Events & Programs",
  titleLine1: "Shaping the future,",
  titleLine2: "one event at a time.",
  description:
    "Events that inspire action, spark collaboration, and redefine what's possible. Workshops and hackathons. Open to everyone.",
  ctaHref: "#events-catalogue",
  ctaLabel: "Explore Events",
} as const;

export const EVENTS_STATS = [
  { value: "30+", label: "Workshops and Events" },
  { value: "Free", label: "Events" },
  { value: "6", label: "Years Running" },
] as const;

export const EVENTS_MISSION = {
  pill: "Mission",
  title: "Our Mission",
  pointNumber: "1",
  pointTitle: "The Mission is simple",
  body: "Our Event Series are designed to provide a platform for learning, collaboration, and innovation across emerging technology fields. These events bring together experts, enthusiasts, and innovators to explore a particular theme, learn practical insights, and work on real-world challenges.",
} as const;

export const EVENTS_CTA = {
  title: "Never miss an event.",
  description:
    "Subscribe and be the first to know about upcoming workshops, hackathons, and other events.",
  ctaHref: "/build-with-us/membership",
  ctaLabel: "Join the Community",
} as const;

export type PastEventDetailCopy = {
  summary: string;
  aimTitle: string;
  aimBody: string;
  goalsIntro: string;
  goals: readonly { title: string; description: string }[];
  objectivesTitle: string;
  objectivesBody: string;
  gallery: {
    photos: readonly { src: string; alt: string }[];
    videos?: readonly { label: string; href: string }[];
  };
  keynote: {
    intro: string;
    speakers: readonly {
      name: string;
      role: string;
      imageSrc: string;
      imageAlt: string;
    }[];
  };
  leaders: {
    intro: string;
    people: readonly {
      name: string;
      role: string;
      bio: string;
      imageSrc: string;
      imageAlt: string;
    }[];
  };
  partners: readonly string[];
};

export const PAST_EVENT_DETAILS: Record<string, PastEventDetailCopy> = {
  ws_emerging_trends_2026_01: {
    summary:
      "A focused product-and-innovation workshop exploring how builders can convert emerging trends into viable, real-world solutions.",
    aimTitle: "Event Overview",
    aimBody:
      "The January 2026 edition of the Renaissance Innovation Labs Monthly Innovation Workshop Series, themed “Emerging Trends, Product Pathways & Opportunity Mapping”, convened engineers, founders, and aspiring product builders for a two-day practical session.\n\nHosted in Port Harcourt, the workshop focused on identifying opportunity spaces, validating assumptions quickly, and translating trend signals into solutions that can survive market realities.\n\nThrough keynotes, facilitated group sessions, and collaborative breakout exercises, participants mapped user problems, tested concept direction, and learned practical ways to prioritize execution over noise.\n\nBy the close of the event, attendees had clearer product pathways, stronger collaboration networks, and actionable next steps for building with confidence.",
    goalsIntro: "Discover what we aim to achieve with this groundbreaking session.",
    goals: [
      {
        title: "Improve Opportunity Mapping",
        description:
          "Help participants identify high-value problem spaces and connect trend signals to practical product direction.",
      },
      {
        title: "Strengthen Product Thinking",
        description:
          "Build confidence in framing user problems, defining success criteria, and deciding what to ship first.",
      },
      {
        title: "Accelerate Collaborative Building",
        description:
          "Encourage cross-functional collaboration between technical, design, and strategy participants.",
      },
      {
        title: "Translate Insight into Action",
        description:
          "Ensure participants leave with concrete pathways, priorities, and implementation checkpoints.",
      },
    ],
    objectivesTitle: "What we planned and delivered",
    objectivesBody:
      "The January 2026 workshop was designed to move participants from abstract trend discussions to practical product decisions.\n\nAcross two days, sessions combined trend interpretation, user-problem mapping, and guided execution planning. Participants worked through structured exercises that challenged assumptions, clarified target users, and sharpened product priorities.\n\nBy the end of the event, teams had clearer solution directions, stronger confidence in execution sequencing, and practical frameworks they could apply immediately in their own products and organizations.",
    gallery: {
      photos: [
        {
          src: "/assets/images/programs/demo-days.jpg",
          alt: "Participants listening during opportunity mapping session",
        },
        {
          src: "/assets/images/programs/workshops.jpg",
          alt: "Workshop participants collaborating in groups",
        },
        {
          src: "/assets/images/innovation/workshops2.png",
          alt: "Facilitated practical workshop discussion",
        },
        {
          src: "/assets/images/innovation/girltalk.png",
          alt: "Speaker sharing practical innovation insights",
        },
        {
          src: "/assets/images/innovation/kids2.png",
          alt: "Audience engaging with presenters",
        },
        {
          src: "/assets/images/innovation/project2.png",
          alt: "RIL community members at the event venue",
        },
      ],
      videos: [],
    },
    keynote: {
      intro: "Insights from leaders shaping practical innovation in Africa's builder ecosystem.",
      speakers: [
        {
          name: "Lydia Nwabueze",
          role: "Programs Lead, Renaissance Innovation Labs",
          imageSrc: "/assets/images/about/lydia.png",
          imageAlt: "Lydia Nwabueze portrait",
        },
        {
          name: "Michael Ejeh",
          role: "Product Strategy Facilitator",
          imageSrc: "/assets/images/about/michael.png",
          imageAlt: "Michael Ejeh portrait",
        },
      ],
    },
    leaders: {
      intro:
        "Industry leaders and practitioners who've built things and want to help you do the same.",
      people: [
        {
          name: "Ayanfe Adedayo",
          role: "Product Manager, Ecosystem Programs",
          bio: "Ayanfe has worked with startup and growth-stage teams to design pragmatic product systems. His sessions focused on framing the right user problems and building toward measurable outcomes.",
          imageSrc: "/assets/images/about/ayanfe.png",
          imageAlt: "Ayanfe Adedayo portrait",
        },
        {
          name: "Barry Ogu",
          role: "Founder, Scale Teams Collective",
          bio: "Barry supports founders and product teams across Africa with go-to-market planning and execution. He shared frameworks for prioritizing opportunities under real operational constraints.",
          imageSrc: "/assets/images/about/barry.png",
          imageAlt: "Barry Ogu portrait",
        },
      ],
    },
    partners: [
      "CareerEx",
      "GDG Port Harcourt",
      "Scaleloft",
      "Speedlink",
      "Raven",
    ],
  },
  ws_modern_builder_2025_12: {
    summary:
      "As AI becomes mainstream, how can teams ensure their products are used responsibly?",
    aimTitle: "Event Overview",
    aimBody:
      "The December 2025 edition of the Renaissance Innovation Labs Monthly Innovation Workshop Series, themed “The Modern Builder's Playbook”, convened builders, engineers, and product leaders for a practical deep dive into responsible AI.\n\nHosted in Port Harcourt, the one-day workshop focused on translating AI concepts into real products by exploring guardrails, safety, and sustainable deployment practices.\n\nThrough keynote sessions, panels, and collaborative exercises, participants examined real-world use cases, learned from experienced practitioners, and documented repeatable playbooks they could take back to their teams.\n\nThe event strengthened RIL's position as a home for responsible innovation and gave attendees clarity on how to ship AI-powered products with confidence.",
    goalsIntro: "Discover what we aim to achieve with this groundbreaking session.",
    goals: [
      {
        title: "Strengthen Collaboration & Connections",
        description:
          "Enhance teamwork across technical, design, and strategy disciplines while fostering meaningful connections among tech professionals and builders.",
      },
      {
        title: "Enhance Problem-Solving Skills",
        description:
          "Build participants' ability to frame real-world challenges and create practical solutions aligned with the workshop theme.",
      },
      {
        title: "Apply Modern Innovation Tools",
        description:
          "Increase confidence in using AI, data modeling, and workflow automation through hands-on experience.",
      },
      {
        title: "Generate Impact & Brand Visibility",
        description:
          "Develop solutions that tackle real industry challenges while enhancing visibility through partnerships and media coverage.",
      },
    ],
    objectivesTitle: "What we planned and delivered",
    objectivesBody:
      "The December 2025 edition of the Renaissance Innovation Labs Monthly Innovation Workshop Series, themed “The Modern Builder's Playbook”, brought together engineers, product leaders, and founders for a focused, one day deep dive into responsible AI and modern product development.\n\nThrough keynotes, panels, and hands-on sessions, participants explored how guardrails, fine-tuning, prompt safety, and robust evaluation can turn AI ideas into reliable, production-ready products that serve real users.\n\nAttendees left with clearer playbooks, practical frameworks, and new collaboration networks to help them ship safer, more resilient AI-powered products in 2026 and beyond.",
    gallery: {
      photos: [
        {
          src: "/assets/images/innovation/girltalk.png",
          alt: "Speaker presenting during workshop session",
        },
        {
          src: "/assets/images/innovation/workshops2.png",
          alt: "Participants collaborating in a workshop room",
        },
        {
          src: "/assets/images/programs/workshops.jpg",
          alt: "Audience engaging in workshop discussion",
        },
        {
          src: "/assets/images/programs/demo-days.jpg",
          alt: "Attendees seated during practical session",
        },
        {
          src: "/assets/images/innovation/kids2.png",
          alt: "Participants listening to speakers",
        },
        {
          src: "/assets/images/innovation/project2.png",
          alt: "Community members at RIL event",
        },
      ],
      videos: [],
    },
    keynote: {
      intro: "Insights from visionaries shaping the future of business and technology.",
      speakers: [
        {
          name: "Shammah Nei",
          role: "Managing Director, Renaissance Innovation Labs",
          imageSrc: "/assets/images/about/shammah.png",
          imageAlt: "Shammah Nei portrait",
        },
        {
          name: "Bliss Chukwudi",
          role: "Front-end Developer, Renaissance Innovation Labs",
          imageSrc: "/assets/images/about/bliss.png",
          imageAlt: "Bliss Chukwudi speaking",
        },
      ],
    },
    leaders: {
      intro:
        "Industry leaders and practitioners who've built things and want to help you do the same.",
      people: [
        {
          name: "Ayaosi Godfrey",
          role: "Co-Organizer GDG, PH",
          bio: "Ayaosi Godfrey is an experienced product manager with over 8 years building and scaling digital products across Africa. He leads Helbgade Technologies Limited, a digital product agency helping organizations create modern, scalable, and impactful experiences.",
          imageSrc: "/assets/images/about/michael.png",
          imageAlt: "Ayaosi Godfrey portrait",
        },
        {
          name: "Boma Amakiri",
          role: "Founder & CEO of Scaleloft and Squegy",
          bio: "Boma Amakiri is the Founder & CEO of Scaleloft and Squegy, leading innovative teams that build scalable solutions across tech and on-demand services. He's passionate about technology and creating products that make a real impact.",
          imageSrc: "/assets/images/about/barry.png",
          imageAlt: "Boma Amakiri portrait",
        },
      ],
    },
    partners: [
      "CareerEx",
      "Scaleloft",
      "GDG Port Harcourt",
      "Speedlink",
      "ASYNCPAY",
      "FIGN",
      "Raven",
    ],
  },
} as const;
