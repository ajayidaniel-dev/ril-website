import type { JsonPlaceholderPost } from "@/types/post";

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

export async function fetchSamplePosts(): Promise<JsonPlaceholderPost[]> {
  const res = await fetch(POSTS_URL, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Failed to load posts (${res.status})`);
  }
  return res.json() as Promise<JsonPlaceholderPost[]>;
}
