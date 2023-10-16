import { ListUserOrgs } from "@/lib/controllers/userOrg"
import { authOptions } from "../api/auth/[...nextauth]/route"
import BaseCard from "@/components/cards/BaseCard"
import { getServerSession } from "next-auth"
import OrgCard from "@/components/cards/OrgCard"
import { redirect } from "next/navigation"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import Link from "next/link"

const UserOrgsPage = async () => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/login')

  const userOrgs = await ListUserOrgs(session.user.id)

  return <div className="max-w-screen-xl m-auto flex items-center justify-center h-full">
    <BaseCard>
      <div className="text-4xl font-bold w-full flex items-end p-4 border-b dark:border-neutral-700">Your Orgs</div>
      <div className="grid grid-cols-4 gap-4 p-4">
        {userOrgs.map(userOrg =>
          <Link key={userOrg.orgId} href={`/orgs/${userOrg.orgId}`}>
            <OrgCard
              key={userOrg.orgId}
              name={userOrg.org.name}
              standing={userOrg.standing || 'Member'}
              memberCount={userOrg.org.memberCount}
              logo={userOrg.org.logo}
            />
          </Link>
        )}
      </div>
      <div className="border-t dark:border-neutral-800 w-full p-4">
        <Link href="/orgs/create">
          <BasicButton text="Create" />
        </Link>
      </div>
    </BaseCard>
  </div>
}

export default UserOrgsPage
