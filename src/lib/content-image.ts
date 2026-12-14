/**
 * Same-origin resize URLs for files that stay in `public/images`.
 * Astro's `/_image` endpoint (sharp) encodes WebP at quality 75.
 * Width is capped at 1600 — the enlarged-view ceiling.
 */

export const contentImageWidths = {
  thumb: 600,
  split: 1160,
  hero: 1370,
  enlarged: 1600,
} as const

const QUALITY = 75
const LOCAL_PHOTO = /^\/images\/[^\s?]+\.(?:jpe?g|png)$/i

export function contentImageSrc(
  src: string | undefined,
  width: number,
): string | undefined {
  if (!src || !LOCAL_PHOTO.test(src)) return src
  const capped = clampWidth(width)
  const params = new URLSearchParams({
    href: src,
    w: String(capped),
    q: String(QUALITY),
    f: "webp",
  })
  return `/_image?${params.toString()}`
}

function clampWidth(width: number): number {
  if (!Number.isFinite(width)) return contentImageWidths.thumb
  return Math.min(contentImageWidths.enlarged, Math.max(1, Math.round(width)))
}
