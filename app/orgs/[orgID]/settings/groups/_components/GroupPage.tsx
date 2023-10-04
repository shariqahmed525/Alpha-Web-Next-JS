'use client'

import BaseCard from "@/components/cards/BaseCard"
import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton";
import { Heading, SubHeading } from "@/components/text/Headings";
import { useEffect, useState } from "react";
import { Permission, PermissionScopes, PermissionsInfoList } from "@/lib/permissions";
import useSWRMutation from 'swr/mutation'
import { useParams, useRouter } from "next/navigation";
import { fetcher, poster } from "@/lib/swrMethods";
import { EditGroupBodyType } from "@/lib/validators/groups";
import { OrgGroup } from "@prisma/client";
import PermissionPanel from "./PermissionPanel";
import { MdSave } from "react-icons/md";
import { mutate } from "swr"

interface Props {
  group: OrgGroup
}

const OrgGroupPage = ({ group }: Props) => {
  const [permissions, setPermissions] = useState<PermissionScopes[]>(group?.scopes as PermissionScopes[] || [])
  const [groupName, setGroupName] = useState<string>(group?.name || "")
  const router = useRouter()

  useEffect(() => {
    setPermissions(group?.scopes as PermissionScopes[] || [])
    setGroupName(group?.name || "")
  }, [group])

  const { orgId } = group

  const { trigger: editGroup } = useSWRMutation(
    `/api/org/${orgId}/groups/edit`,
    poster<EditGroupBodyType>,
    {
      onSuccess: () => {
        mutate(`/api/org/${orgId}/groups`)
      }
    }
  )

  return <div className="flex flex-col h-full space-y-2">
    <div className="w-full border-b dark:border-neutral-800">
      <Heading>Editing {group.name}</Heading>
    </div>
    <div>
      <SubHeading>Group Name</SubHeading>
      <div>
        <TextInput value={groupName} onChange={(e) => setGroupName(e.currentTarget.value)} />
      </div>
    </div>
    <div className="grow">
      <SubHeading>Permissions</SubHeading>
      <PermissionPanel permissions={permissions} setPermissions={setPermissions} />
    </div>
    <div className="w-full">
      <BasicButton
        onClick={() =>
          editGroup({
            orgGroupId: group.id,
            name: groupName,
            permissions: permissions
          })
        }
        icon={<MdSave />}
        text="Save"
      />
    </div>
  </div>
}

export default OrgGroupPage
