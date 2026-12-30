import { type Person } from "schema-dts"

import { fullName } from "@/content/config"
import { host } from "@/lib/next"

export const siteUrl = `https://${host}`
export const personId = `${siteUrl}/#person`

// Short form to reference the author. The full description of the person is on the home page.
export const authorJsonLd = {
  "@type": "Person",
  "@id": personId,
  name: fullName,
  url: siteUrl,
} satisfies Person
