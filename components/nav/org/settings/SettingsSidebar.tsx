'use client'

import { usePathname } from "next/navigation";
import SettingsNavItem from "./SettingsSidebarItem";
import { Heading } from "@/components/text/Headings";
import { MdGroup, MdSettings, MdToggleOn } from "react-icons/md";

interface Props {
  orgId: string
}

const SettingsSidebar = ({ orgId }: Props) => {
  const activeItem = usePathname().split('/')[4]

  return <div className="border-r dark:border-neutral-500 h-full">
    <div className="p-4">
      <SettingsNavItem
        href={`/orgs/${orgId}/settings`}
        text="General"
        icon={<MdSettings />}
        active={activeItem === undefined}
      />
      <SettingsNavItem
        href={`/orgs/${orgId}/settings/groups`}
        text="Groups"
        icon={<MdGroup />}
        active={activeItem === 'groups'}
      />
      <SettingsNavItem
        href={`/orgs/${orgId}/settings/features`}
        text="Features"
        icon={<MdToggleOn />}
        active={activeItem === 'features'}
      />
    </div>
  </div>
}

export default SettingsSidebar
