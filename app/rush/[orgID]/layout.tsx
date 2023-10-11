import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { NextServerPageProps, OrgIDParam } from "@/types/pages"
import { getServerSession } from "next-auth"
import { signIn } from "next-auth/react"
import { redirect } from "next/navigation"
import { ReactNode } from "react"

const RushLayout = async ({ children, params }) => {
  // const session = await getServerSession(authOptions)
  // if (!session || !session.user) redirect(`/api/auth/signin`)
  //
  return children
}

export default RushLayout
