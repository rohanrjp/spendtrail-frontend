export function apiUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`
  return `/api${clean.startsWith("/api") ? "" : clean}`
}
