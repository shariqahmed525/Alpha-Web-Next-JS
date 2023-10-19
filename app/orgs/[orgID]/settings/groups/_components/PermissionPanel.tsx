import Switch from "@/components/inputs/Switch"
import TextInput from "@/components/inputs/TextInput"
import { Description } from "@/components/text/Description"
import { Permission, PermissionScopes, PermissionsInfoList } from "@/lib/permissions"
import { useRef, useState } from "react"

interface PermissionPanelProps {
  setPermissions: (scopes: PermissionScopes[]) => void
  permissions: PermissionScopes[]
}

const PermissionPanel = ({ setPermissions, permissions }: PermissionPanelProps) => {
  return <div className="grid grid-cols-2 gap-2 dark:bg-neutral-800 rounded-md p-2">
    {PermissionsInfoList.map(p =>
      <div key={p.name + p.scope} className="w-full h-min bg-neutral-900 rounded-md flex items-center gap-2 p-2">
        <Switch
          checked={permissions.includes(p.scope)}
          onChange={(e) => !e.target.checked
            ? setPermissions(permissions.filter(ap => ap !== p.scope))
            : setPermissions([...permissions, p.scope])}
        />
        <div className="grow">
          <div className="font-bold text-white">{p.name}</div>
          <Description className="text-[white]/70">{p.description}</Description>
        </div>
      </div>
    )}
  </div>
}

export default PermissionPanel
