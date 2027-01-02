import { createAuthClient } from "better-auth/react"
import { adminClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
  plugins: [adminClient()],
})

export const signInSocial = async (provider: "github" | "google") => {
  await authClient.signIn.social({
    provider: provider,
  })
}
