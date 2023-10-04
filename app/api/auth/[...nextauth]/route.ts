import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import { ListUserOrgs } from "@/lib/controllers/userOrg";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
    })
  ],
  callbacks: {
    async jwt({ user, token }) {
      const orgs = await ListUserOrgs(user.id)

      token.orgs = orgs.map(({ org, scopes, owner }) => ({
        name: org.name,
        id: org.id,
        logo: org.logo,
        administrator: scopes.includes('administrator') || owner
      })
      )

      if (user) {
        token.id = user.id
      }

      return token
    },
    async session({ session, user }) {
      const orgs = await ListUserOrgs(user.id)

      session.user.orgs = orgs.map(({ org, scopes, owner }) => ({
        name: org.name,
        id: org.id,
        logo: org.logo,
        administrator: scopes.includes('administrator') || owner
      })
      )

      if (session?.user) {
        session.user.id = user.id
      }

      return session

    }
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
