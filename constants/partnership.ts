/**
 * Copy and assets for `/partnership`.
 */

export const PARTNERSHIP_HERO = {
  pill: "Partnership/Sponsorship",
  titleLines: ["Building the future", "of innovation together."] as const,
  description:
    "We don't build alone. Our partners are co-creators of the ecosystem we're growing globally.",
  primaryCtaHref: "/partnership/sponsorship-form",
  primaryCtaLabel: "Become a Sponsor",
  secondaryCtaHref: "/partnership/partnership-enquiry",
  secondaryCtaLabel: "Partner With Us",
} as const;

export const PARTNERSHIP_STATS = [
  { value: "6+", label: "Years\nRunning" },
  { value: "12+", label: "Strategic\nPartners" },
  { value: "200+", label: "Community\nMembers" },
  { value: "150+", label: "Fellows\nTrained" },
] as const;

export type PartnershipStoryBlock = {
  num: number;
  title: string;
  body: string;
};

export type PartnershipStoryYear = {
  year: number;
  images: readonly [string, string];
  leftColumn: readonly PartnershipStoryBlock[];
  rightColumn: readonly PartnershipStoryBlock[];
  /** When true, show “Join the Community” under the right column for this year. */
  showCommunityCta?: boolean;
};

export const PARTNERSHIP_STORY_YEARS: readonly PartnershipStoryYear[] = [
  {
    year: 2019,
    images: ["/assets/images/partnership/image1.png", "/assets/images/partnership/image2.png"],
    leftColumn: [
      {
        num: 1,
        title: "Empowering Young Talents: The Birth of RIL in 2019",
        body: "RIL collaborated with other like-minded tech communities in Port Harcourt the same year it was founded, recognizing the value of collaboration in pushing change. We collaborated on an amazing project: the international space apps challenge.",
      },
      {
        num: 3,
        title: "Community Growth",
        body: "RIL's participation in the space applications competition not only catapulted the area into the global stage but also highlighted the talent pool that had previously gone unnoticed. The incident acted as a catalyst for change, encouraging other groups and people to realize the importance of supporting the growth of youthful talent.",
      },
    ],
    rightColumn: [
      {
        num: 2,
        title: "We Gave Back",
        body: "RIL collaborated with other like-minded tech communities in Port Harcourt the same year it was founded, recognizing the value of collaboration in pushing change. We collaborated on an amazing project: the international space apps challenge. This global event gave aspiring innovators and developers a forum to display their skills and ideas, with a particular emphasis on space-related concerns.",
      },
    ],
    showCommunityCta: true,
  },
  {
    year: 2020,
    images: ["/assets/images/partnership/image3.png", "/assets/images/partnership/image4.png"],
    leftColumn: [
      {
        num: 1,
        title: "Revolutionising Africa's Tech Space with Disruptive Innovations and Local Talent",
        body: "One company stands out in the bustling environment of Africa's tech industry for its unwavering commitment to modernize the sector with disruptive innovations and solutions. We’ve become a change agent, spending extensively on nurturing local talent, encouraging collaborations, and generating ground-breaking products that address Africans' genuine needs.",
      },
      {
        num:3,
        title: "Building Everything You Need",
        body: "Beyond partnerships, RIL excels in innovation. The company has also taken on the task of creating products, especially for individual customers' needs. RIL has created innovative solutions that cater to specific needs by utilizing its profound awareness of African markets and developing trends.",
      }
    ],
    rightColumn: [
      {
        num: 2,
        title: "Nuturing Local Talents",
        body: "RIL is aware of the enormous potential of local talent to advance technology in Africa. RIL has built strong programs targeted at enabling and fostering African entrepreneurs through strategic investments. These programs, which include training seminars, mentorship programs, and scholarships, allow people to advance their education and contribute to the expansion of the tech sector.",
      },
    ],
    showCommunityCta: true,
  },
  {
    year: 2021,
    images: ["/assets/images/partnership/image5.png", "/assets/images/partnership/image6.png"],
    leftColumn: [
      {
        num: 1,
        title: "Our Fellowship Program and Revolutionary Products",
        body: "In 2021, we embarked on a groundbreaking journey to empower young innovators through our fellowship program. We gave extensive training and essential tools to over 25 young people in order to combine and nurture their skills. We are proud of their achievements today, as they lend their skills to international partner organizations.",
      },
      {
        num:3,
        title:"Our Suite of Revolutionary Products",
        body:"From the inception of our fellowship program in 2021 through the extraordinary successes of our graduates, we have experienced the transformational power of education.In addition to our dedication to talent development, we have created a range of breakthrough products that are transforming industries and generating positive change."
      }
    ],
    rightColumn: [
      {
        num: 2,
        title: "Transforming Industries",
        body: "In addition to our fellowship program, we concentrated on developing ground-breaking products that tackle contemporary issues. These innovative solutions are transforming numerous sectors and bringing about significant change.",
      },
    ],
    showCommunityCta: true,
  },
  {
    year: 2022,
    images: ["/assets/images/partnership/image7.png", "/assets/images/partnership/image8.png"],
    leftColumn: [
      {
        num: 1,
        title: "The RIL Success Story and Community Development",
        body: "RIL went through a series of beautiful changes this year that completely revamped our overall dynamics and placed us on a stage as a top tech company in Port Harcourt.",
      },
      {
        num:3,
        title:"",
        body:"Our focus was perked up to accommodate our vision; “To be the center of activities for the technology community in Port Harcourt, Rivers State and Nigeria, driving innovation and community development in all areas of the modern world.” We were keen on seeing our vision through by seizing our core values."
      }
    ],
    rightColumn: [
      {
        num: 2,
        title: "We call it our morph year",
        body: "This is a story about how a company started its journey towards greatness. Although Renaissance Innovation Labs started in 2019, I think you’ll all agree with me that 2022 was a defining year for us.",
      },
    ],
  },
  {
    year: 2023,
    images: ["/assets/images/partnership/image9.png", "/assets/images/partnership/image10.png"],
    leftColumn: [
      {
        num: 1,
        title: "Laying the Foundation for Community and Innovation",
        body: "In 2023, Renaissance Innovation Labs focused on fostering community collaboration, encouraging innovation, and introducing young minds to technology.",
      },
      {
        num:3,
        title:"Port Harcourt Founders and Influencers Meetup:",
        body:"We hosted an ecosystem-building meetup that brought together key stakeholders in Port Harcourt’s tech space to discuss growth, challenges, and opportunities for collaboration. It strengthened local connections and sparked new partnerships."
      },
      {
        num:5,
        title:"Summer Camp for Kids:",
        body:"Our members participated in the AI Dev Challenge, building real-world projects like Find Dive and RIL Merger, now available on Playground. This nurtured innovation and showcased the lab’s capacity to execute AI-powered solutions."
      }
    ],
    rightColumn: [
      {
        num: 2,
        title: "Collaboration with Write the Docs Nigeria:",
        body: "We supported an Open Source Documentation Meetup to help contributors better understand documentation best practices and contribute to global open-source projects. This created a pipeline of new tech writers and fostered a culture of technical contribution.",
      },
      {
        num:4,
        title:"AI Dev Challenge:",
        body:"Our members participated in the AI Dev Challenge, building real-world projects like Find Dive and RIL Merger, now available on Playground. This nurtured innovation and showcased the lab’s capacity to execute AI-powered solutions."
      }
    ],
  },
  {
    year: 2024,
    images: ["/assets/images/partnership/image11.png", "/assets/images/partnership/image12.png"],
    leftColumn: [
      {
        num: 1,
        title: "Expanding Training and Strategic Partnerships",
        body: "Building on the momentum of 2023, we scaled our impact in 2024 by launching more structured training programs and entering into larger ecosystem partnerships:",
      },
      {
        num:3,
        title:"Understudy program",
        body:"Through three batches, we mentored early-stage tech enthusiasts by assigning real projects, organizing practical sessions, and strengthening their soft skills. Some participants secured jobs and freelance opportunities upon completion."
      }
    ],
    rightColumn: [
      {
        num: 2,
        title: "Tech Bootcamp",
        body: "We trained 12 participants across Web Development, Product Design, and Data Analysis. The program combined practical training with mentorship, enabling participants to build portfolio-ready projects.",
      },
      {
        num:4,
        title:"TerraExpo: Partnership",
        body:"We partnered with TerraExpo to host Africa’s largest AI and Drone event. With hundreds of attendees, this event positioned Port Harcourt on the map as a growing hub for emerging technologies and reinforced our role as ecosystem enablers."
      }
    ],
  },
  {
    year: 2025,
    images: ["/assets/images/partnership/image13.png", "/assets/images/partnership/image14.png"],
    leftColumn: [
      {
        num: 1,
        title: "Deepening Inclusion, Access, and Empowerment",
        body: "This year has been focused on empowering under-represented groups, offering inclusive access to innovation, and fostering community-led growth:",
      },
      {
        num:3,
        title:"Our Own International Women’s Day Event:",
        body:"We partnered with She Code Africa to co-host their International Women’s Day (IWD) celebration and collaborated with Techrity on a tech mentorship initiative. These partnerships strengthened support systems for women and early-stage tech talents."
      }
    ],
    rightColumn: [
      {
        num: 2,
        title: "Strategic Partnerships:",
        body: "We partnered with She Code Africa to co-host their International Women’s Day (IWD) celebration and collaborated with Techrity on a tech mentorship initiative. These partnerships strengthened support systems for women and early-stage tech talents.",
      },
      {
        num:4,
        title:"Free Space to Innovate Initiative:",
        body:"We opened our lab to the public, offering free access to electricity, internet, and workspace. This initiative supported over 20 people, freelancers, students, and creators, many of whom have shared positive feedback on how this support helped them work better and faster."
      }
    ],
  },
] as const;

export const PARTNERSHIP_OUR_STORY_HEADER = {
  pill: "Our Story",
  title: "Six years of building, growing, and giving back.",
  subtitle:
    "Unveiling the chapters of our Inspiring Journey, year by year from humble beginnings to unstoppable progress.",
} as const;

export type PartnershipFutureCard = {
  stat: string;
  statLabel: string;
  indexLabel: string;
  heading: string;
  description: string;
  tags: readonly string[];
};

export const PARTNERSHIP_FUTURE_PLANS = {
  pill: "Future Plans",
  title: "Five commitments. One direction.",
  subtitle:
    "By 2031. These are the things we are building toward with real targets and real accountability.",
  cards: [
    {
      stat: "10k+",
      statLabel: "Lives Impacted By 2031",
      indexLabel: "1. PEOPLE",
      heading: "A place where a generation begins.",
      description:
        "RIL will be the starting point for the next generation of West African technologists, because a generation's potential should not be limited by where it is born.",
      tags: [
        "60 monthly workshops",
        "500+ fellows",
        "2,000+ children via KCC",
      ],
    },
    {
      stat: "12+",
      statLabel: "Emerging Technologies",
      indexLabel: "2. TECHNOLOGY",
      heading: "A lab that brings the future closer.",
      description:
        "12+ emerging technologies introduced ahead of the curve from agentic AI to MCP-powered systems, through bootcamps, build sprints, and the AI Lab.",
      tags: ["12+ technologies", "50+ member projects", "100+ venture directory"],
    },
    {
      stat: "30+",
      statLabel: "Hardware Driven\nProjects By 2031",
      indexLabel: "3. HARDWARE",
      heading: "A home for the physical future.",
      description:
        "West Africa's leading community Robotics Lab, running youth programs, hosting regional competitions, and supporting 30+ hardware-driven projects by 2031.",
      tags: ["Regional competitions", "Youth robotics "],
    },
    {
      stat: "50+",
      statLabel: "Global\nPartners",
      indexLabel: "4. Network",
      heading: "A network with intent.",
      description:
        "50+ active collaborators spanning AI labs, universities, government bodies, and diaspora networks. Every partnership measured by the depth of impact it creates, not the name on the letterhead.",
      tags: ["50+ collaborators", "20+ international partners"],
    },
    {
      stat: "5",
      statLabel: "Annual\nFlagship Events",
      indexLabel: "5. VOICE",
      heading: "A voice on the global stage.",
      description:
        "Five flagship annual gatherings drawing 500+ each, and 25+ pieces of public research. Port Harcourt will belong in every serious conversation about the future of African innovation.",
      tags: ["5 Annual events", "500+ per event", "25+ publications"],
    },
  ] as const satisfies readonly PartnershipFutureCard[],
};

export const PARTNERSHIP_SPONSORSHIP = {
  id: "partnership-sponsorship" as const,
  pill: "Sponsorship",
  titleLines: ["Fuel the next generation."] as const,
  paragraphs: [
    "Your sponsorship directly funds the programs that are training, mentoring, and launching the next generation of innovative builders.",
    "Every contribution, large or small, keeps these programs free and accessible to the community.",
    "Sponsor instantly via GitHub Sponsors, or fill in the form and our team will follow up directly to discuss the details.",
  ],
} as const;

export const PARTNERSHIP_SPONSOR_AREAS = {
  pill: "Sponsor",
  title: "Areas you can sponsor",
  ctaHref: "/partnership/sponsorship-form",
  ctaLabel: "Become a Sponsor",
  steps: [
    {
      number: 1,
      title: "Workshops",
      description: "Practical skills sessions open to the public",
    },
    {
      number: 2,
      title: "Kids Code Club",
      description: "Introducing children to coding & technology",
    },
    {
      number: 3,
      title: "Robotics",
      description: "Hardware, kits, and robotics training programs",
    },
    {
      number: 4,
      title: "AI Lab",
      description: "Compute resources, tools, and AI program delivery",
    },
    {
      number: 5,
      title: "Hackathons",
      description: "Prizes, infrastructure, and event operations",
    },
    {
      number: 6,
      title: "Innovation Space",
      description: "Keeping the lab open, equipped, and accessible",
    },
  ],
} as const;

export const PARTNERSHIP_INTRO = {
  pill: "Partnership",
  titleLines: ["Partner", "with the lab."] as const,
  paragraphs: [
    "A partnership with RIL means you're embedded in the ecosystem. Co-creating programs, connecting your brand to the community, and opening real doors for the builders we're developing together.",
    "We welcome two kinds of partners: organisations that want to co-sponsor or fund programs, and organisations that want to give our community real value, through credits, tools, swag, job opportunities, internship slots, or learning resources.",
  ],
} as const;

export const PARTNERSHIP_HOW_IT_WORKS = {
  id: "partnership-opportunities" as const,
  pill: "How it Works",
  title: "Partnership Opportunities",
  subtitle:
    "Explore flexible ways to support, engage, and grow with the RIL ecosystem.",
  ctaHref: "/contact",
  ctaLabel: "Partner With Us",
  steps: [
    {
      title: "Program Sponsors & Co-funders",
      description:
        "Fund a specific program, event, or initiative. Your organisation gets visibility, recognition, and direct access to the talent pipeline you help build.",
    },
    {
      title: "Community Benefits Partners",
      description:
        "Offer our members real value as software credits, swag packs, job postings, internship slots, or any benefit that helps builders grow",
    },
    {
      title: "What You Get in Return",
      description:
        "Logo placement, speaking slots, talent access, co-branded initiatives, social amplification, and a stake in building Africa's tech future.",
    },
    {
      title: "Fully Flexible Arrangements",
      description:
        "Every partnership is tailored. Fill the form and we'll schedule a call to explore a meaningful collaboration for your organization.",
    },
  ],
} as const;
