import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from 'next-auth/providers/email'
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { GetUserSessionData, ListUserOrgs } from "@/lib/controllers/userOrg";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  pages: {
    // signIn: '/login',
    // signOut: '/logout'
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
    }),
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: process.env.EMAIL_SERVER_PORT,
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD
        }
      },
      from: process.env.EMAIL_FROM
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
      const orgs = await GetUserSessionData(user.id)

      session.user.orgs = orgs.map(({ org, scopes, owner, groups }) => ({
        name: org.name,
        id: org.id,
        logo: org.logo,
        scopes: groups.map(({ group }) => group.scopes).flat(),
        administrator: scopes.includes('administrator') || owner
      }))

      if (session?.user) {
        session.user.id = user.id
      }

      return session

    }
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
