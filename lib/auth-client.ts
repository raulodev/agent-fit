import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient()

export const signInSocial = async (provider: "github" | "google") => {
  await authClient.signIn.social({
    provider: provider,
  })
}
