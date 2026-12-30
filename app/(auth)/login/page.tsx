import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LoginForm } from "./login-form"
import { getTranslations } from "next-intl/server"

export default async function Page() {
  const t = await getTranslations("login")

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
        <CardFooter className="text-sm text-muted-foreground">
          {t("noAccount")}&nbsp;
          <Link
            href="/register"
            className="text-primary underline-offset-4 hover:underline"
          >
            {t("register")}
          </Link>
        </CardFooter>
      </Card>
    </main>
  )
}
