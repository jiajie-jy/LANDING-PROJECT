import { NextResponse, type NextRequest } from "next/server"
import { acceptsMarkdown } from "@/lib/content-negotiation"
import { HOME_MARKDOWN, SITE_URL } from "@/lib/site"

const representationLinks = `</>; rel="alternate"; type="text/markdown", <${SITE_URL}/llms.txt>; rel="describedby"`

export function proxy(request: NextRequest) {
  if (acceptsMarkdown(request.headers.get("accept"))) {
    return new Response(HOME_MARKDOWN, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Language": "es",
        Vary: "Accept",
        Link: representationLinks,
      },
    })
  }

  const response = NextResponse.next()
  const existingVary = response.headers.get("Vary")
  if (
    !existingVary
      ?.split(",")
      .some((value) => value.trim().toLowerCase() === "accept")
  ) {
    response.headers.set(
      "Vary",
      existingVary ? `${existingVary}, Accept` : "Accept"
    )
  }
  response.headers.set("Link", representationLinks)
  return response
}

export const config = {
  matcher: ["/"],
}
