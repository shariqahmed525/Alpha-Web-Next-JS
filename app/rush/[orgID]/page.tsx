import BaseCard from "@/components/cards/BaseCard"
import { CacheGetOrg } from "@/lib/controllers/org"
import { NextServerPageProps, OrgIDParam } from "@/types/pages"
import { redirect } from "next/navigation"
import RushClientPage from "./_components/Client"
import { getSession } from "next-auth/react"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

const RushPage = async ({ params }: NextServerPageProps<OrgIDParam>) => {
  const session = await getServerSession(authOptions)

  if (session?.user.orgs.some(org => org.id === params.orgID)) redirect(`/orgs/${params.orgID}`)

  const org = await CacheGetOrg(params.orgID)

  if (!org) return redirect('/orgs')
  if (org.rushOpen === false) return <div>this org is not accepting invites anymore</div>

  return <RushClientPage org={org} />
}

export default RushPage
