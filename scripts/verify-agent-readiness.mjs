import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"

const origin = new URL(process.argv[2] ?? "http://localhost:3000").origin
const results = []
const isLocal = ["localhost", "127.0.0.1"].includes(new URL(origin).hostname)

async function check(name, run) {
  try {
    await run()
    results.push({ name, passed: true })
    process.stdout.write(`✓ ${name}\n`)
  } catch (error) {
    results.push({ name, passed: false })
    process.stderr.write(`✗ ${name}\n${error.stack ?? error}\n`)
  }
}

function assertVaryAccept(response) {
  const vary = response.headers.get("vary") ?? ""
  assert.ok(
    vary.split(",").some((value) => value.trim().toLowerCase() === "accept"),
    `Expected Vary to include Accept, received: ${vary || "(missing)"}`
  )
}

await check("Homepage negotiates a Markdown representation", async () => {
  const response = await fetch(origin, {
    headers: { Accept: "text/markdown" },
  })
  const body = await response.text()
  assert.equal(response.status, 200)
  assert.match(response.headers.get("content-type") ?? "", /^text\/markdown/i)
  assertVaryAccept(response)
  assert.ok(body.startsWith("# FitManager"))
  assert.ok(
    body.length > 500,
    "Markdown homepage should contain substantive copy"
  )
  assert.match(response.headers.get("link") ?? "", /rel="describedby"/)
})

await check(
  "Homepage keeps HTML and exposes raw content and headings",
  async () => {
    const response = await fetch(origin, {
      headers: { Accept: "text/html" },
    })
    const body = await response.text()
    assert.equal(response.status, 200)
    assert.match(response.headers.get("content-type") ?? "", /^text\/html/i)
    if (!isLocal) assertVaryAccept(response)
    assert.match(body, /<h1\b/i)
    assert.match(body, /software de gesti\u00f3n para entrenadores personales/i)

    const visibleHtml = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    const text = visibleHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")
    assert.ok(
      text.length > 500,
      `Expected >500 raw-text characters, got ${text.length}`
    )

    const headingLevels = [...visibleHtml.matchAll(/<h([1-6])(?:\s|>)/gi)].map(
      (match) => Number(match[1])
    )
    assert.equal(headingLevels[0], 1, "The first heading must be H1")
    for (let index = 1; index < headingLevels.length; index += 1) {
      assert.ok(
        headingLevels[index] <= headingLevels[index - 1] + 1,
        `Heading hierarchy skips from H${headingLevels[index - 1]} to H${headingLevels[index]}`
      )
    }
  }
)

await check(
  "Markdown is selected only when its quality is preferred",
  async () => {
    const markdownPreferred = await fetch(origin, {
      headers: { Accept: "text/markdown;q=1, text/html;q=0.5" },
    })
    assert.match(
      markdownPreferred.headers.get("content-type") ?? "",
      /^text\/markdown/i
    )

    const htmlPreferred = await fetch(origin, {
      headers: { Accept: "text/markdown;q=0.2, text/html;q=1" },
    })
    assert.match(
      htmlPreferred.headers.get("content-type") ?? "",
      /^text\/html/i
    )
  }
)

await check("Unknown paths return useful Markdown 404s", async () => {
  const response = await fetch(`${origin}/__agent-404-probe`, {
    headers: { Accept: "text/markdown" },
  })
  const body = await response.text()
  assert.equal(response.status, 404)
  assert.match(response.headers.get("content-type") ?? "", /^text\/markdown/i)
  assertVaryAccept(response)
  assert.ok(body.length >= 20)
  assert.match(body, /\[.*\]\(https:\/\/.*(?:sitemap\.xml|llms\.txt)/i)
})

await check("Unknown paths retain an HTML 404 for browsers", async () => {
  const response = await fetch(`${origin}/__browser-404-probe`, {
    headers: { Accept: "text/html" },
  })
  const body = await response.text()
  assert.equal(response.status, 404)
  assert.match(response.headers.get("content-type") ?? "", /^text\/html/i)
  assertVaryAccept(response)
  assert.match(body, /<h1[^>]*>404/i)
})

await check(
  "llms.txt follows the Markdown outline and links to public content",
  async () => {
    const response = await fetch(`${origin}/llms.txt`)
    const body = await response.text()
    assert.equal(response.status, 200)
    assert.match(response.headers.get("content-type") ?? "", /text\/plain/i)
    assert.match(body, /^# FitManager\s/)
    assert.match(body, /> FitManager is a software project/)
    assert.match(
      body,
      /Base URL: https:\/\/proyectolanding-coral\.vercel\.app\//
    )
    assert.match(body, /^## Product/m)
    assert.match(body, /^## When to use FitManager/m)
    assert.match(body, /independent personal trainer needs one place/i)
    assert.match(body, /^## Machine-readable resources/m)
    assert.match(body, /\[FitManager homepage\]\(https:\/\//)
  }
)

await check(
  "Sitemap and robots endpoints are valid and consistent",
  async () => {
    const [sitemapResponse, robotsResponse] = await Promise.all([
      fetch(`${origin}/sitemap.xml`),
      fetch(`${origin}/robots.txt`),
    ])
    const [sitemap, robots] = await Promise.all([
      sitemapResponse.text(),
      robotsResponse.text(),
    ])
    assert.equal(sitemapResponse.status, 200)
    assert.match(sitemapResponse.headers.get("content-type") ?? "", /xml/i)
    assert.match(sitemap, /<urlset\b/)
    assert.ok(sitemap.includes("https://proyectolanding-coral.vercel.app/"))
    assert.equal(robotsResponse.status, 200)
    assert.match(robots, /User-agent:\s*\*/i)
    assert.match(robots, /Allow:\s*\//i)
    assert.ok(
      robots.includes("https://proyectolanding-coral.vercel.app/sitemap.xml")
    )
    for (const path of ["about", "contact", "privacy"]) {
      assert.ok(sitemap.includes(`https://proyectolanding-coral.vercel.app/${path}`), `Sitemap is missing /${path}`)
    }
  }
)

await check("Homepage includes valid SoftwareApplication JSON-LD", async () => {
  const response = await fetch(origin, {
    headers: { Accept: "text/html" },
  })
  const body = await response.text()
  const match = body.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i
  )
  assert.ok(match, "JSON-LD script was not found in the raw HTML")
  const jsonLd = JSON.parse(match[1])
  assert.equal(jsonLd["@context"], "https://schema.org")
  assert.equal(jsonLd["@type"], "SoftwareApplication")
  assert.equal(jsonLd.name, "FitManager")
  assert.equal(jsonLd.url, "https://proyectolanding-coral.vercel.app")
  assert.ok(Array.isArray(jsonLd.featureList) && jsonLd.featureList.length >= 3)
  assert.ok(jsonLd.keywords.includes("rutinas de entrenamiento"))
  assert.ok(jsonLd.knowsAbout.includes("Planificación de rutinas de entrenamiento"))
})

await check("Trust pages are public, substantive, and have page metadata", async () => {
  for (const [path, title] of [["about", "Sobre FitManager"], ["contact", "Contacto | FitManager"], ["privacy", "Privacidad | FitManager"]]) {
    const response = await fetch(`${origin}/${path}`, { headers: { Accept: "text/html" } })
    const body = await response.text()
    assert.equal(response.status, 200, `/${path} should return HTTP 200`)
    assert.match(response.headers.get("content-type") ?? "", /^text\/html/i)
    assert.match(body, /<h1\b/i)
    assert.ok(body.includes(`<title>${title}</title>`), `/${path} title should be ${title}`)
    assert.ok(body.includes(`href="https://proyectolanding-coral.vercel.app/${path}"`), `/${path} canonical is missing`)
    const text = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")
    assert.ok(text.length > 500, `/${path} should include >500 characters of raw content; got ${text.length}`)
  }
})

await check("Homepage declares Open Graph image metadata and serves its PNG", async () => {
  const homepage = await fetch(origin, { headers: { Accept: "text/html" } })
  const html = await homepage.text()
  const imageMatch = html.match(/<meta property="og:image" content="([^"]+)"/i)
  assert.ok(imageMatch, "Homepage must expose og:image")
  const imageUrl = new URL(imageMatch[1], origin)
  imageUrl.host = new URL(origin).host
  imageUrl.protocol = new URL(origin).protocol
  const image = await fetch(imageUrl)
  assert.equal(image.status, 200)
  assert.match(image.headers.get("content-type") ?? "", /^image\/png/i)
  const imageBytes = new Uint8Array(await image.arrayBuffer())
  assert.ok(imageBytes.length > 1000, `OG image should exceed 1 KB; got ${imageBytes.length}`)
  assert.deepEqual([...imageBytes.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10])
})

await check(
  "Vercel appends Accept to the homepage Vary header at the edge",
  async () => {
    const config = JSON.parse(await readFile("vercel.json", "utf8"))
    const rootRoute = config.routes?.find((route) => route.src === "/")
    const varyTransform = rootRoute?.transforms?.find(
      (transform) =>
        transform.type === "response.headers" &&
        transform.op === "append" &&
        transform.target?.key?.toLowerCase() === "vary" &&
        transform.args?.toLowerCase() === "accept"
    )
    assert.ok(
      rootRoute?.continue,
      "The Vercel transform must continue to Next.js routing"
    )
    assert.ok(
      varyTransform,
      "A response-header append transform for Vary: Accept is required"
    )
  }
)

if (results.some((result) => !result.passed)) {
  process.exitCode = 1
} else {
  process.stdout.write(`\n${results.length} agent-readiness checks passed.\n`)
}
