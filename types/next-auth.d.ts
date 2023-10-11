import NextAuth, { DefaultSession } from "next-auth"

interface SessionOrg {
  name: string
  id: string
  logo?: string | null
  scopes: string[]
  administrator: boolean
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      orgs: SessionOrg[]
    } & DefaultSession["user"]
  }
}
