const DEFAULT_BACKEND_API_URL = "https://spendtrail-backend-85132303481.asia-south1.run.app"

export const BACKEND_API_URL =
  process.env.NEXT_PUBLIC_BACKEND_API_URL || DEFAULT_BACKEND_API_URL

export function buildApiUrl(path: string) {
  return new URL(path, BACKEND_API_URL).toString()
}
