import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from 'next-auth/providers/email'
import CredentialsProvider from 'next-auth/providers/credentials'
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { GetUserSessionData, ListUserOrgs } from "@/lib/controllers/userOrg";
import { prisma } from "@/lib/prisma";
import bcrypt from 'bcrypt'

const TRIGGER = {
  UPDATE: 'update',
  SIGN_IN: 'signIn',
  SIGN_UP: 'signUp',
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  pages: {
    signIn: '/login',
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "text", },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials.password) {
          return null
        }
        const user = await prisma.user.findUnique({
          where: { email: credentials?.email }
        })
        if (!user){
           return null
        }
        const matchPassword = await bcrypt.compare(credentials?.password, user?.password!)
        return matchPassword ? user : null
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ user, token , trigger , session }) {
      if (user) {
        const orgs = await ListUserOrgs(user.id)
        token.orgs = orgs.map(({ org, scopes, owner }) => ({
          name: org.name,
          id: org.id,
          logo: org.logo,
          administrator: scopes.includes('administrator') || owner
        })
        )
      }
      if (user) {
        token.id = user.id
      }
      if(trigger === TRIGGER.UPDATE) {
        if(session.user) {
          token.name = session.user.name
        }
      }
      return {...token }
    },
    async session({ session, token }) {
      
      const orgs = await GetUserSessionData(token?.id as string)
      session.user.orgs = orgs.map(({ org, scopes, owner, groups }) => ({
        name: org.name,
        id: org.id,
        logo: org.logo,
        scopes: groups.map(({ group }) => group.scopes).flat(),
        administrator: scopes.includes('administrator') || owner
      }))
      if (session?.user) {
        session.user.id  = token.id as string
      }
      return { ...session }

    }
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
