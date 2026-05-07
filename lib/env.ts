function readPublicEnv(key: `NEXT_PUBLIC_${string}`): string | undefined {
  return process.env[key];
}

export function getSiteUrl(): string {
  return readPublicEnv("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000";
}

export function getCmsUrl(): string {
  return (
    process.env.CMS_URL ??
    readPublicEnv("NEXT_PUBLIC_CMS_URL") ??
    "https://ril-cms-strapi-production.up.railway.app"
  );
}
