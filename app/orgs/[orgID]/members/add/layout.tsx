import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { PermissionScopes } from "@/lib/permissions"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { ReactNode } from "react"

const AddMemberLayout = async ({ children, params }: { children: ReactNode, params: { orgID: string } }) => {
  // get user session and check if a member
  const session = await getServerSession(authOptions)
  if (!session)
    return redirect('/orgs')

  const sessionOrg = session.user.orgs.find(o => o.id === params.orgID)
  if (!sessionOrg) return redirect('/orgs')

  if (!sessionOrg.scopes.some(scope => scope === 'invite_members') && !sessionOrg.administrator) return redirect(`/orgs/${params.orgID}/members`)

  return <div className="flex h-full">
    {children}
  </div>
}

export default AddMemberLayout
