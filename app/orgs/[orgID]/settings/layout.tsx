import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import BaseCard from "@/components/cards/BaseCard"
import SettingsNavItem from "@/components/nav/org/settings/NavItem"
import SettingsSidebar from "@/components/nav/org/settings/SettingsSidebar"
import { Heading, SubHeading } from "@/components/text/Headings"
import { getServerSession } from "next-auth"
import { redirect, usePathname } from "next/navigation"
import { ReactNode } from "react"

const OrgSettingsPage = async ({ children, params }: { children: ReactNode, params: { orgID: string } }) => {
  const session = await getServerSession(authOptions)
  if (!session || !session.user.orgs.some(o => o.id === params.orgID && o.administrator))
    return redirect(`/orgs/${params.orgID}`)

  return <div className="max-w-screen-xl m-auto p-8 h-full">
    <BaseCard className="h-full">
      <div className="flex h-full">
        <SettingsSidebar orgId={params.orgID} />
        <div className="p-4 w-full">
          {children}
        </div>
      </div>
    </BaseCard>
  </div>
}

export default OrgSettingsPage
