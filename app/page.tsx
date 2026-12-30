import type { Metadata } from "next"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = ["equipment", "goal", "chat"] as const

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("landing.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function Page() {
  const t = await getTranslations("landing")

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between px-6 py-4">
        <span className="font-semibold">{t("footer.rights")}</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/login"
            className="text-muted-foreground underline-offset-4 hover:underline"
          >
            {t("nav.login")}
          </Link>
          <Link
            href="/register"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("nav.register")}
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center">
          <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
            {t("hero.badge")}
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {t("hero.description")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/80"
            >
              {t("hero.cta")}
            </Link>
            <Link
              href="/login"
              className="inline-flex h-10 items-center rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-muted"
            >
              {t("hero.secondary")}
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-20">
          <h2 className="text-center text-2xl font-semibold">
            {t("features.title")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature}>
                <CardHeader>
                  <CardTitle>{t(`features.items.${feature}.title`)}</CardTitle>
                  <CardDescription>
                    {t(`features.items.${feature}.description`)}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t px-6 py-6 text-sm text-muted-foreground">
        <span>{t("footer.rights")}</span>
        <nav className="flex items-center gap-4">
          <Link href="/terms" className="underline-offset-4 hover:underline">
            {t("footer.terms")}
          </Link>
          <Link href="/privacy" className="underline-offset-4 hover:underline">
            {t("footer.privacy")}
          </Link>
        </nav>
      </footer>
    </div>
  )
}
