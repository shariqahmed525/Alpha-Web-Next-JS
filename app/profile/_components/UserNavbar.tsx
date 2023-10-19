'use client'

import DangerButton from "@/components/inputs/buttons/DangerButton"
import NavItem from "@/components/nav/NavItem"
import { useSession } from "next-auth/react"
import { usePathname } from "next/navigation"
import { MdDashboard, MdHome, MdPerson, MdSettings } from "react-icons/md"
import {RxExit} from 'react-icons/rx'

const UserNavbar = () => {
  const pathname = usePathname()
  const session = useSession()

  return <div className="flex w-[200px] flex-col h-full dark:bg-black border-r dark:border-neutral-500 p-2">
    <div className="flex flex-col justify-between h-full p-2 rounded-md">
      <div>
        <NavItem icon={<MdHome />} text="Home" href="/profile/" />
        <NavItem icon={<MdDashboard />} text="Orgs" href="/profile/orgs" />
        <NavItem icon={<MdPerson />} text="Profile" href="/profile/settings" />
      </div>
      <div>
        {
          session?.data &&
          <NavItem icon={<RxExit />} text="Sign Out" href="/logout" />
        }
      </div>
    </div>
  </div>
}

export default UserNavbar
