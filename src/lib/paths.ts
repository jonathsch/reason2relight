// Prefix a path under public/ with the site base ("/reason2relight"), so pages
// can reference assets as "teaser.mp4" instead of hard-coding the base path.
export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
