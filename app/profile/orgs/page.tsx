import { getServerSession } from "next-auth"
import { authOptions } from "../../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import { ListUserOrgs } from "@/lib/controllers/userOrg"
import { Heading } from "@/components/text/Headings"
import Link from "next/link"
import OrgCard from "@/components/cards/OrgCard"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { MdAdd } from "react-icons/md"

const UserPage = async () => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/login')

  const userOrgs = await ListUserOrgs(session.user.id)

  return <div className="p-4 w-full space-y-2">
    <div className="flex justify-between items-end">
      <Heading>Orgs</Heading>
    </div>
    <div className="grid grid-cols-3 gap-2">
      {userOrgs.map(org =>
        <Link key={org.orgId} href={`/orgs/${org.orgId}`}>
          <OrgCard
            key={org.orgId}
            name={org.org.name}
            standing={org.standing || 'Member'}
            memberCount={org.org.memberCount}
            logo={org.org.logo}
          />
        </Link>
      )}
      <Link href="/profile/orgs/create">
        <div className="border border-dashed dark:border-neutral-500 rounded-md flex items-center justify-center gap-2 cursor-pointer hover:dark:bg-neutral-800 transition-all h-full font-bold">
          <MdAdd />
          <div>Create New Org</div>
        </div>
      </Link>
    </div>
  </div>
}

export default UserPage
