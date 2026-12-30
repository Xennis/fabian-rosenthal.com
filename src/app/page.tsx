import type { Metadata } from "next"
import { type Graph } from "schema-dts"

import { fullName, homePage, locale, pageTitle, profileLargeImage } from "@/content/config"
import { getCollections } from "@/content/collections"
import { AuthorHeader } from "@/components/author-header"
import { authorJsonLd, personId, siteUrl } from "@/content/structured-data"
import { Projects } from "@/components/projects"
import { Podcast } from "@/components/podcast"
import { Headline2 } from "@/components/layout/headline"
import { Link } from "@/components/layout/link"

export const metadata: Metadata = {
  alternates: {
    canonical: homePage,
  },
}

export default function HomePage() {
  const collections = getCollections()
  const jsonLd: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: pageTitle,
        inLanguage: locale,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: {
          ...authorJsonLd,
          alternateName: "Xennis",
          description: `${fullName} ist Softwareentwickler, Indie Hacker und Creator.`,
          image: `${siteUrl}${profileLargeImage}`,
          jobTitle: "Softwareentwickler",
          worksFor: { "@type": "Organization", name: "cc.systems", url: "https://cc.systems/en/" },
          sameAs: collections.authorSameAsLinks.map((l) => l.href),
        },
      },
    ],
  }

  return (
    <>
      <AuthorHeader socialLinks={collections.homeSocialLinks} />
      <div className="mx-auto max-w-(--breakpoint-md) pt-14 sm:pt-16">
        <Headline2>Kurzbiografie</Headline2>
        <div className="flex flex-col py-2">
          {collections.shortBio.map((s, index) => {
            return (
              <span key={index} className="flex flex-row leading-7">
                <span aria-hidden={true} className="pe-1.5">
                  {s.emoji}
                </span>
                <span>{s.text}</span>
              </span>
            )
          })}
        </div>
        <div className="pt-2.5">
          Ich arbeite vier Tage pro Woche bei{" "}
          <Link href="https://cc.systems/en/" target="_blank">
            cc.systems
          </Link>{" "}
          und entwickle dort Software-Anwendungen für Kunden. Daneben führe ich ein Solo-Unternehmen und entwickle Apps
          und SaaS-Produkte.
        </div>
        <Podcast />
        <Projects />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
