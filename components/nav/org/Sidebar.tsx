'use client'

import BaseCard from "@/components/cards/BaseCard"
import { Org } from "@prisma/client"
import SidebarNavItem from "./SidebarNavItem"
import { GetUserOrgAndOrgType } from "@/lib/controllers/userOrg"
import { usePathname } from "next/navigation"
import { MdSettings } from "react-icons/md"

interface Props {
  orgUser: GetUserOrgAndOrgType | null
}

const OrgNavbar = ({ orgUser }: Props) => {
  const activeItem = usePathname().split('/')[3]

  const isAdmin = orgUser?.scopes.includes('admin') || orgUser?.owner

  return <div className="w-full flex dark:bg-black relative -mt-2">
    <div className="px-4 flex w-full">
      <SidebarNavItem text={'Dashboard'} href={`/orgs/${orgUser?.orgId}`} active={activeItem === undefined} />
      <SidebarNavItem text="Groups" href={`/orgs/${orgUser?.orgId}/groups`} active={activeItem === 'groups'} />
      <SidebarNavItem text="Users" href={`/orgs/${orgUser?.orgId}/users`} active={activeItem === 'users'} />
      {isAdmin &&
        <div className="ml-auto">
          <SidebarNavItem
            text="Settings"
            icon={<MdSettings size={20} />}
            href={`/orgs/${orgUser?.orgId}/settings`}
            active={activeItem === 'settings'}
          />
        </div>}
    </div>
    <div className="absolute bottom-0 w-full dark:bg-neutral-700 h-0.5 z-10" />
  </div>
}

export default OrgNavbar
