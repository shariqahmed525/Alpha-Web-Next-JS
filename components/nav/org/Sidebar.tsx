'use client'

import BaseCard from "@/components/cards/BaseCard"
import { Org } from "@prisma/client"
import { GetUserOrgAndOrgType } from "@/lib/controllers/userOrg"
import { usePathname } from "next/navigation"
import { MdDashboard, MdDirectionsRun, MdGroup, MdMail, MdOutlineMan, MdPerson, MdSettings } from "react-icons/md"
import NavItem from "../NavItem"

interface Props {
  orgUser: GetUserOrgAndOrgType | null
}

const OrgNavbar = ({ orgUser }: Props) => {
  const activeItem = usePathname().split('/')[3]

  const isAdmin = orgUser?.scopes.includes('admin') || orgUser?.owner

  return <div className="h-full flex dark:bg-black border-r dark:border-neutral-800">
    <div className="p-4 flex flex-col w-full space-y-2">
      <NavItem
        icon={<MdDashboard size={20} />}
        text={'Dashboard'}
        href={`/orgs/${orgUser?.orgId}`}
        active={activeItem === undefined}
      />
      <NavItem icon={<MdGroup size={20} />} text="Groups" href={`/orgs/${orgUser?.orgId}/groups`} active={activeItem === 'groups'} />
      <NavItem icon={<MdPerson size={20} />} text="Members" href={`/orgs/${orgUser?.orgId}/members`} active={activeItem === 'members'} />
      <NavItem
        icon={<MdDirectionsRun size={20} />}
        text="Rush"
        href={`/orgs/${orgUser?.orgId}/rush`}
        active={activeItem === 'rush'}
        subItems={[
          { href: `/orgs/${orgUser?.orgId}/rush`, text: 'PNMs', icon: <MdPerson /> },
          { href: `/orgs/${orgUser?.orgId}/rush/invite`, text: 'Invite', icon: <MdMail /> },
          { href: `/orgs/${orgUser?.orgId}/rush/settings`, text: 'Settings', icon: <MdSettings /> }
        ]}
      />
      {isAdmin &&
        <NavItem
          text="Settings"
          icon={<MdSettings size={20} />}
          href={`/orgs/${orgUser?.orgId}/settings`}
          active={activeItem === 'settings'}
        />
      }
    </div>
    <div className="absolute bottom-0 w-full dark:bg-neutral-700 h-0.5 z-10" />
  </div>
}

export default OrgNavbar
