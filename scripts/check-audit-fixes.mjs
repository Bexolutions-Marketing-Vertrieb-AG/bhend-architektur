#!/usr/bin/env node
/**
 * Unit checks for audit fixes that do not need a running server:
 * content-image URLs, SEO truncate, and vercel.json redirect + image cache.
 */
import fs from "node:fs"
import path from "node:path"
import { registerHooks } from "node:module"
import { pathToFileURL } from "node:url"

const ASTRO_ENV_STUB = `data:text/javascript,${encodeURIComponent(
  [
    'export const PUBLIC_SITE_URL = "https://www.example.test"',
    'export const PUBLIC_SITE_NAME = "Test"',
    'export const PUBLIC_SITE_DESCRIPTION = "Desc"',
    'export const PUBLIC_ORGANIZATION_NAME = "Org"',
    'export const PUBLIC_ORGANIZATION_LOGO = "/images/logo.png"',
  ].join("\n"),
)}`

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "astro:env/client" || specifier === "astro:env/server") {
      return {
        url: ASTRO_ENV_STUB,
        format: "module",
        shortCircuit: true,
      }
    }
    if (specifier.startsWith("~/")) {
      const base = path.resolve("src", specifier.slice(2))
      const file = [
        `${base}.ts`,
        `${base}.tsx`,
        `${base}.mjs`,
        `${base}.js`,
        base,
      ].find(
        (candidate) =>
          fs.existsSync(candidate) && fs.statSync(candidate).isFile(),
      )
      if (file) return nextResolve(pathToFileURL(file).href, context)
    }
    return nextResolve(specifier, context)
  },
})

const { contentImageSrc } = await import(
  pathToFileURL(path.resolve("src/lib/content-image.ts")).href
)
const { truncate } = await import(
  pathToFileURL(path.resolve("src/lib/seo.ts")).href
)

let failed = 0

function assert(cond, msg) {
  if (!cond) {
    console.error(`FAIL  ${msg}`)
    failed++
  } else {
    console.log(`ok    ${msg}`)
  }
}

function imageParams(src, width) {
  const out = contentImageSrc(src, width)
  assert(
    typeof out === "string",
    `contentImageSrc(${src}, ${width}) returns a string`,
  )
  if (typeof out !== "string") return null
  const url = new URL(out, "http://localhost")
  return { out, url }
}

const thumb = imageParams("/images/example.jpg", 600)
if (thumb) {
  assert(thumb.url.pathname === "/_image", "thumb URL uses /_image")
  assert(
    thumb.url.searchParams.get("href") === "/images/example.jpg",
    "thumb href is the local jpg",
  )
  assert(thumb.url.searchParams.get("w") === "600", "thumb width is 600")
  assert(thumb.url.searchParams.get("q") === "75", "thumb quality is 75")
  assert(thumb.url.searchParams.get("f") === "webp", "thumb format is webp")
}

const enlarged = imageParams("/images/example.jpg", 2400)
if (enlarged) {
  assert(
    enlarged.url.searchParams.get("w") === "1600",
    "width above 1600 is capped at 1600",
  )
  assert(enlarged.url.searchParams.get("q") === "75", "enlarged quality is 75")
  assert(
    enlarged.url.searchParams.get("f") === "webp",
    "enlarged format is webp",
  )
}

assert(
  contentImageSrc("/images/logo.svg", 600) === "/images/logo.svg",
  "non-jpeg path is returned unchanged",
)

const sentence = "Architektur die den Ort respektiert und langfristig trägt"
const max = 28
const cut = truncate(sentence, max)
const stem = cut.slice(0, -1).trimEnd()
assert(
  cut.length <= max,
  `long sentence length ${cut.length} <= ${max} (${JSON.stringify(cut)})`,
)
assert(
  cut.endsWith("…"),
  `long sentence ends with ellipsis (${JSON.stringify(cut)})`,
)
assert(
  sentence.startsWith(stem),
  `long sentence keeps a prefix (${JSON.stringify(cut)})`,
)
assert(
  stem.length > 0 && /\s/.test(sentence.charAt(stem.length)),
  `long sentence is not cut mid-word (${JSON.stringify(cut)})`,
)

assert(truncate("Oftringen", 40) === "Oftringen", "short string is unchanged")

const packed = "abcdefghijklmnopqrstuvwxyz"
const hard = truncate(packed, 10)
assert(hard.length <= 10, `no-space string length ${hard.length} <= 10`)
assert(hard.endsWith("…"), "no-space string ends with ellipsis")
assert(
  hard === `${packed.slice(0, 9)}…`,
  `no-space string hard-cuts (${JSON.stringify(hard)})`,
)

const vercel = JSON.parse(fs.readFileSync("vercel.json", "utf8"))
const redirect = vercel.redirects?.find(
  (entry) => entry.source === "/index.html",
)
assert(redirect?.destination === "/", "vercel.json redirects /index.html to /")
assert(
  redirect?.permanent === true,
  "vercel.json /index.html redirect is permanent",
)

const imageRule = vercel.headers?.find(
  (entry) => entry.source === "/images/(.*)",
)
const cache = imageRule?.headers?.find(
  (header) => header.key === "Cache-Control",
)
assert(
  cache?.value === "public, max-age=604800, stale-while-revalidate=86400",
  "vercel.json sets the image Cache-Control header",
)

const security = vercel.headers?.find((entry) => entry.source === "/(.*)")
const securityHeaders = new Map(
  (security?.headers ?? []).map((header) => [header.key, header.value]),
)
assert(
  securityHeaders.get("X-Content-Type-Options") === "nosniff",
  "nosniff header present",
)
assert(
  securityHeaders.get("X-Frame-Options") === "DENY",
  "X-Frame-Options present",
)
assert(
  securityHeaders.get("Referrer-Policy") === "strict-origin-when-cross-origin",
  "Referrer-Policy present",
)
assert(
  securityHeaders.get("Permissions-Policy") ===
    "camera=(), microphone=(), geolocation=()",
  "Permissions-Policy present",
)

if (failed > 0) {
  console.error(`\n${failed} audit fix check(s) failed`)
  process.exit(1)
}
console.log("\nok    audit fix checks passed")
