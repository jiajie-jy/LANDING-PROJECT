export function acceptsMarkdown(acceptHeader: string | null) {
  if (!acceptHeader) return false

  const qualityFor = (mediaType: string) => {
    const range = acceptHeader
      .split(",")
      .map((item) => item.trim())
      .find((item) => item.split(";")[0].trim().toLowerCase() === mediaType)

    if (!range) return 0
    const quality = range.match(
      /(?:^|;)\s*q\s*=\s*(0(?:\.\d+)?|1(?:\.0+)?)\s*(?:;|$)/i
    )
    return quality ? Number(quality[1]) : 1
  }

  const markdownQuality = qualityFor("text/markdown")
  const htmlQuality = qualityFor("text/html")
  return markdownQuality > 0 && markdownQuality >= htmlQuality
}
