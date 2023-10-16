'use client'

import DangerButton from "@/components/inputs/buttons/DangerButton"
import NavItem from "@/components/nav/NavItem"
import { usePathname } from "next/navigation"
import { MdDashboard, MdHome, MdPerson, MdSettings } from "react-icons/md"

const UserNavbar = () => {
  const pathname = usePathname()

  return <div className="flex flex-col h-full dark:bg-black border-r dark:border-neutral-500 p-2">
    <div className="p-2 rounded-md">
      <NavItem icon={<MdHome />} text="Home" href="/profile/" />
      <NavItem icon={<MdDashboard />} text="Orgs" href="/profile/orgs" />
      <NavItem icon={<MdPerson />} text="Profile" href="/profile/settings" />
    </div>
  </div>
}

export default UserNavbar
