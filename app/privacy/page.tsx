import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

// Revisa estos valores: deben coincidir con lo que tu app hace de verdad.
const CONTACT = "raulodev@gmail.com"
const UPDATED = "30 de diciembre de 2026"
const IA_PROVIDER = "OpenRouter"
const HOSTING = "https://wasmer.io/"

const sections = ["data", "usage", "sharing", "rights", "health"] as const

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("privacy.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function PrivacyPage() {
  const t = await getTranslations("privacy")

  return (
    <main className="mx-auto max-w-2xl px-6 py-12 leading-relaxed">
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <p className="mt-2 text-muted-foreground">
        {t("updated", { date: UPDATED })}
      </p>
      {sections.map((seccion) => {
        const puntos = t.raw(`sections.${seccion}.points`) as string[]
        return (
          <section key={seccion} className="mt-8">
            <h2 className="text-xl font-semibold">
              {t(`sections.${seccion}.title`)}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {puntos.map((_, index) => (
                <li key={index}>
                  {t(`sections.${seccion}.points.${index}`, {
                    provider: IA_PROVIDER,
                    hosting: HOSTING,
                    contact: CONTACT,
                  })}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </main>
  )
}
