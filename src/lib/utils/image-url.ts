const SUPABASE_HOSTNAME = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

/**
 * Only images hosted in our own Supabase Storage bucket are safe to run
 * through Next.js's image optimizer (its remote-pattern allowlist only
 * covers that host). Arbitrary external URLs pasted by the shop owner are
 * rendered unoptimized instead.
 */
export function isOptimizableImageUrl(url: string): boolean {
  if (!SUPABASE_HOSTNAME) return false;

  try {
    return new URL(url).hostname === SUPABASE_HOSTNAME;
  } catch {
    return false;
  }
}
