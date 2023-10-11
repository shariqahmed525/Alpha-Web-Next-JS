import AddOrgUsersSettingsForm from "./_components/SettingsForm"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import { GetOrg } from "@/lib/controllers/org"

const AddOrgUsersPage = async ({ params }: { params: { orgID: string } }) => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect(`/orgs/${params.orgID}`)

  const org = await GetOrg(params.orgID)
  if (!org) return redirect('/orgs')

  const settings = {
    open: org.open,
    enablePassword: org.enablePassword,
    password: org.joinPassword,
  }

  return <AddOrgUsersSettingsForm settings={settings} orgId={params.orgID} />
}

export default AddOrgUsersPage
