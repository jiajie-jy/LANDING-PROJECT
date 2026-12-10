import { acceptsMarkdown } from "@/lib/content-negotiation"
import { createNotFoundMarkdown, SITE_URL } from "@/lib/site"

function varyAccept() {
  return {
    Vary: "Accept",
    Link: `<${SITE_URL}/llms.txt>; rel="describedby"`,
  }
}

export function GET(request: Request) {
  const pathname = new URL(request.url).pathname

  if (acceptsMarkdown(request.headers.get("accept"))) {
    return new Response(createNotFoundMarkdown(pathname), {
      status: 404,
      headers: {
        ...varyAccept(),
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Language": "es",
      },
    })
  }

  return new Response(
    `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 — Página no encontrada | FitManager</title></head><body><main><h1>404 — Página no encontrada</h1><p>No hemos encontrado la página que buscas. Comprueba la dirección o vuelve al inicio.</p><p><a href="/">Página principal</a> · <a href="/sitemap.xml">Mapa del sitio</a></p></main></body></html>`,
    {
      status: 404,
      headers: {
        ...varyAccept(),
        "Content-Type": "text/html; charset=utf-8",
        "Content-Language": "es",
      },
    }
  )
}
