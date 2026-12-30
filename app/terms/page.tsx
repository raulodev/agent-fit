import type { Metadata } from "next"
import Link from "next/link"
import { getTranslations } from "next-intl/server"

// Revisa estos valores antes de publicar.
const CONTACT = "raulodev@gmail.com"
const UPDATED = "30 de diciembre de 2026"
const MIN_AGE = 18
const COUNTRY = "Canadá"

const sections = [
  "acceptance",
  "what",
  "account",
  "health",
  "use",
  "content",
  "availability",
  "liability",
  "changes",
] as const

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("terms.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function TermsPage() {
  const t = await getTranslations("terms")

  return (
    <main className="mx-auto max-w-2xl px-6 py-12 leading-relaxed">
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <p className="mt-2 text-muted-foreground">
        {t("updated", { date: UPDATED })}
      </p>
      {sections.map((seccion) => {
        const parrafos = t.raw(`sections.${seccion}.paragraphs`) as string[]
        return (
          <section key={seccion} className="mt-8">
            <h2 className="text-xl font-semibold">
              {t(`sections.${seccion}.title`)}
            </h2>
            {parrafos.map((_, index) => (
              <p key={index} className="mt-3">
                {t(`sections.${seccion}.paragraphs.${index}`, {
                  age: MIN_AGE,
                  jurisdiction: COUNTRY,
                  contact: CONTACT,
                })}
              </p>
            ))}
          </section>
        )
      })}
      <p className="mt-10">
        {t("alsoSee")}{" "}
        <Link href="/privacy" className="underline">
          {t("privacyLink")}
        </Link>
        .
      </p>
    </main>
  )
}
