/**
 * Static blog content for `/blogs` until Strapi is connected.
 * Replace `BLOG_POSTS` (and optionally `BLOG_PAGE`) with API data in a server
 * component or route handler, keeping the `BlogPost` type as your adapter target.
 */
import type {
  BlogCategoryFilterId,
  BlogContentBlock,
  BlogPost,
} from "@/types/blog-post";

export const BLOG_PAGE = {
  hero: {
    pill: "RIL Blog",
    titleLines: ["Perspectives from", "inside the lab."],
    description:
      "On tech, learning, innovation, collaboration, and what it takes to build things that matter in Africa.",
    ctaHref: "/about/lab",
    ctaLabel: "Join the Lab",
  },
  featuredHeading: "Featured Post",
  gridHeading: "All Articles",
  newsletter: {
    title: "New articles, straight to your inbox.",
    description:
      "Stay in the loop. Subscribe to get new blog posts, program announcements, and community updates.",
    ctaHref: "/contact",
    ctaLabel: "Stay up to date",
  },
} as const;

export const BLOG_CATEGORY_FILTERS: {
  id: BlogCategoryFilterId;
  label: string;
}[] = [
  { id: "all", label: "All Articles" },
  { id: "ai", label: "AI" },
  { id: "education", label: "Education" },
  { id: "design", label: "Design" },
];

const COVERS = [
  "/assets/images/programs/demo-days.jpg",
  "/assets/images/innovation/project1a.png",
  "/assets/images/programs/kids-code-club.jpg",
  "/assets/images/innovation/workshops2.png",
  "/assets/images/innovation/project4.png",
  "/assets/images/about/hero2.png",
  "/assets/images/innovation/girltalk.png",
  "/assets/images/innovation/project6.png",
] as const;

/** Rich article demo — matches blog detail design (methods + code blocks). */
const JS_RECURRING_ARTICLE_BLOCKS: BlogContentBlock[] = [
  {
    type: "paragraph",
    text: "Hello there! In this article, I'll be showing you how to return recurring elements in a Javascript array with O(n) time complexity. First, I'll be showing you the wrong way to do it, then the correct way. Let's consider the given array;",
  },
  { type: "heading", text: "Method 1" },
  {
    type: "code",
    code: "const numbers = [1, 3, 2, 1, 2, 3, 4, 5, 6, 4];",
  },
  {
    type: "paragraph",
    text: "So our first approach will be to use a nested loop to compare each element with every other element in the array. If we find a match, we push it to a duplicates array—being careful not to add the same value twice.",
  },
  {
    type: "code",
    code: `const findDuplicates = (arr) => {
  const duplicates = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        if (!duplicates.includes(arr[i])) {
          duplicates.push(arr[i]);
        }
      }
    }
  }

  return duplicates;
};

// findDuplicates(numbers) will return [ 1, 2, 3, 4, 6 ]`,
  },
  {
    type: "paragraph",
    text: "In as much as this is the quickest method one can think of, under the hood it has a nested loop which in turn yields O(n)² time complexity in the worst case.",
  },
  {
    type: "paragraph",
    text: "So we move on to method 2.",
  },
  { type: "heading", text: "Method 2" },
  {
    type: "paragraph",
    text: "In the second method, we'll be using something called a hash map. A hash map is a data structure that allows us to store key–value pairs, and we can use non-primitive data types to store the data.",
  },
  {
    type: "paragraph",
    text: "The Map preserves insertion order and lets us check and set entries in amortized O(1) time, so traversing the array once gives us O(n) time overall.",
  },
  {
    type: "paragraph",
    text: "So our second solution will look like this:",
  },
  {
    type: "code",
    code: `const findDuplicates = (arr) => {
  const duplicates = [];

  const map = new Map();

  arr.forEach((number) => {
    if (map.get(number)) {
      duplicates.push(number);
    } else {
      map.set(number, number);
    }
  });

  return duplicates;
};`,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "collaborative-tools-coworking",
    title: "10 Collaborative Tools to Improve Your Coworking Experience",
    excerpt:
      "The rise in remote and hybrid work in recent years has led to a consistent search for ways to improve productivity among remote teams. Here is how collaborative tooling fits coworking spaces.",
    category: "education",
    categoryLabel: "Education",
    dateDisplay: "Feb. 07, 2023",
    readTime: "4 min read",
    coverImage: COVERS[0],
    featured: true,
    body:
      "This is placeholder body copy until Strapi delivers rich text. Coworking spaces balance openness with structure: the right stack helps members focus on building instead of chasing links.\n\nWe grouped tools by job—async updates, whiteboarding, scheduling, and knowledge bases—so you can start small and grow deliberately.",
  },
  {
    id: "blog-2",
    slug: "learning-with-ai-tutors",
    title: "Learning with AI Tutors Without Losing the Human Touch",
    excerpt:
      "AI can scale practice and feedback, but mentors still matter. A practical frame for blending models, guardrails, and lab culture.",
    category: "ai",
    categoryLabel: "AI",
    dateDisplay: "Sept. 08, 2023",
    readTime: "4 min read",
    coverImage: COVERS[1],
    body:
      "Placeholder article body. Pair generative tools with clear learning goals, short sessions, and human review of outputs so learners build judgment—not just speed.",
  },
  {
    id: "blog-3",
    slug: "design-systems-for-small-teams",
    title: "Design Systems That Small Teams Can Actually Maintain",
    excerpt:
      "You do not need a giant component library on day one. Start with tokens, typography, and a handful of patterns your product uses every week.",
    category: "design",
    categoryLabel: "Design",
    dateDisplay: "Aug. 12, 2023",
    readTime: "6 min read",
    coverImage: COVERS[2],
    body:
      "Placeholder body. Document decisions as you ship: naming, spacing, and states matter more than pixel-perfect coverage when the team is small.",
  },
  {
    id: "blog-4",
    slug: "from-workshop-to-shipped-demo",
    title: "From Workshop to Shipped Demo in Two Weeks",
    excerpt:
      "How we structure short cycles so participants leave with something shareable—not just slides.",
    category: "education",
    categoryLabel: "Education",
    dateDisplay: "Jul. 01, 2023",
    readTime: "5 min read",
    coverImage: COVERS[3],
    body:
      "Placeholder body. Scope to one user story, cut scope again, and celebrate a public link or recording at the end of the sprint.",
  },
  {
    id: "blog-5",
    slug: "prompts-that-help-debugging",
    title: "Prompt Patterns That Actually Help Debugging",
    excerpt:
      "When to paste stack traces, how to ask for hypotheses, and why smaller prompts beat walls of context.",
    category: "ai",
    categoryLabel: "AI",
    dateDisplay: "Jun. 19, 2023",
    readTime: "7 min read",
    coverImage: COVERS[4],
    body:
      "Placeholder body. Treat the model as a junior pair: give reproduction steps, expected vs actual, and ask for ranked hypotheses.",
  },
  {
    id: "blog-6",
    slug: "accessible-color-on-marketing-sites",
    title: "Accessible Color on Marketing Sites",
    excerpt:
      "Quick checks beyond contrast ratios: focus order, motion, and typography on real devices your audience uses.",
    category: "design",
    categoryLabel: "Design",
    dateDisplay: "May. 04, 2023",
    readTime: "5 min read",
    coverImage: COVERS[5],
    body:
      "Placeholder body. Pair automated scans with manual keyboard passes and a real-content stress test on mobile.",
  },
  {
    id: "blog-7",
    slug: "open-lab-office-hours",
    title: "Why We Run Open Lab Office Hours",
    excerpt:
      "Drop-in time lowers the barrier to asking questions and surfaces projects we would never see through forms alone.",
    category: "education",
    categoryLabel: "Education",
    dateDisplay: "Apr. 22, 2023",
    readTime: "3 min read",
    coverImage: COVERS[6],
    body:
      "Placeholder body. Consistency beats duration: same slot each week, friendly hosts, and a lightweight sign-in so we can follow up.",
  },
  {
    id: "blog-8",
    slug: "evaluating-llm-apis-for-prototypes",
    title: "Evaluating LLM APIs for Weekend Prototypes",
    excerpt:
      "Latency, pricing, and safety defaults—what to measure before you invite users to try a build.",
    category: "ai",
    categoryLabel: "AI",
    dateDisplay: "Mar. 11, 2023",
    readTime: "8 min read",
    coverImage: COVERS[7],
    body:
      "Placeholder body. Script three representative tasks, log failures, and cap spend before you open the demo publicly.",
  },
  {
    id: "blog-9",
    slug: "posters-that-get-read",
    title: "Posters That Get Read in Busy Hallways",
    excerpt:
      "Hierarchy, one promise, and a single CTA—lessons from campus events applied to lab open days.",
    category: "design",
    categoryLabel: "Design",
    dateDisplay: "Feb. 02, 2023",
    readTime: "4 min read",
    coverImage: COVERS[0],
    body:
      "Placeholder body. Sketch at phone width first; if the headline is not legible on a photo walk-by, simplify.",
  },
  {
    id: "blog-10",
    slug: "javascript-array-recurring-elements",
    title:
      "How to Return Recurring Elements in a Javascript Array With O(n) Time Complexity",
    excerpt:
      "A walkthrough of the nested-loop approach versus a hash map—why the first is intuitive but costly, and how to get linear time with a Map.",
    category: "education",
    categoryLabel: "Education",
    dateDisplay: "December 12, 2022",
    readTime: "2 min read",
    coverImage: COVERS[5],
    body: "",
    contentBlocks: JS_RECURRING_ARTICLE_BLOCKS,
    closing: "I do hope you've found this helpful. Thanks.",
    tags: [
      "javascript",
      "array",
      "array-javascript-array-methods-map-filter-foreach",
    ],
    views: 50,
    relatedSlugs: [
      "collaborative-tools-coworking",
      "pulling-your-own-weights",
    ],
  },
  {
    id: "blog-11",
    slug: "pulling-your-own-weights",
    title: "Pulling Your Own Weights.",
    excerpt:
      "As a tech professional, you probably spend most of your day sitting in front of a computer. While this may be great for your career momentum, movement and balance matter more than we admit.",
    category: "education",
    categoryLabel: "Education",
    dateDisplay: "Sept. 08, 2023",
    readTime: "2 min read",
    coverImage: COVERS[1],
    body:
      "Placeholder body for a wellness-focused piece. Small habits—walks, stretching between builds, and honest breaks—compound faster than all-nighters.",
  },
];

export const BLOG_PAGE_SIZE = 4;

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Same category first, then others — for the article footer strip. */
export function getRelatedBlogPosts(
  slug: string,
  limit = 2,
): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return [];

  if (current.relatedSlugs?.length) {
    const curated = current.relatedSlugs
      .map((s) => getBlogPostBySlug(s))
      .filter((p): p is BlogPost => p != null && p.slug !== slug);
    if (curated.length > 0) {
      return curated.slice(0, limit);
    }
  }

  const others = BLOG_POSTS.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}
