"use client"

import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { Heading, SubHeading } from "@/components/text/Headings"
import { useState } from "react"
import { PermissionScopes } from "@/lib/permissions"
import useSWRMutation from "swr/mutation"
import { useParams, useRouter } from "next/navigation"
import { fetcher, poster } from "@/lib/swrMethods"
import { EditGroupBodyType } from "@/lib/validators/groups"
import { OrgGroup } from "@prisma/client"
import PermissionPanel from "../../_components/PermissionPanel"
import { MdSave } from "react-icons/md"
import useSWR from "swr"
import BackButton from "@/components/inputs/buttons/BackButton"
import BaseCard from "@/components/cards/BaseCard"

const EditOrgGroupPage = () => {
  const { orgID, orgGroupId } = useParams()
  const router = useRouter()

  const {
    data: group,
    isLoading,
    error,
    mutate,
  } = useSWR(`/api/org/${orgID}/groups/${orgGroupId}`, fetcher<OrgGroup>, {
    onSuccess: (data) => {
      setGroupName(data.name)
      setPermissions(data.scopes as PermissionScopes[])
    },
    revalidateOnFocus: false,
    revalidateIfStale: true,
  })

  const [permissions, setPermissions] = useState<PermissionScopes[]>(
    (group?.scopes as PermissionScopes[]) || []
  )
  const [groupName, setGroupName] = useState<string>(group?.name || "")

  const { trigger: editGroup } = useSWRMutation(
    `/api/org/${orgID}/groups/edit`,
    poster<EditGroupBodyType>,
    {
      onSuccess: () => {
        mutate()

        router.push(`/orgs/${orgID}/settings/groups`)
      },
    }
  )

  if (error) {
    router.replace(`/orgs/${orgID}/settings/groups`)
    return <div>Redirecting...</div>
  }

  if (isLoading || !group) return <div>Loading</div>

  return (
    <div className="w-full h-full flex items-center justify-center">
    <BaseCard className="p-6 py-12">
    <div className="flex flex-col h-full space-y-2">
      <BackButton />
      <div className="w-full pb-4">
        <Heading>Editing {groupName}</Heading>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <SubHeading>Group Name</SubHeading>
          <div>
            <TextInput
              value={groupName}
              onChange={(e) => setGroupName(e.currentTarget.value)}
            />
          </div>
        </div>
      </div>
      <div className="grow">
        <SubHeading>Permissions</SubHeading>
        <PermissionPanel
          permissions={permissions}
          setPermissions={setPermissions}
        />
      </div>
      <div className="border-t dark:border-neutral-700 w-full">
        <BasicButton
          onClick={() =>
            editGroup({
              orgGroupId: group.id,
              name: groupName,
              permissions: permissions,
            })
          }
          icon={<MdSave />}
          text="Save"
        />
      </div>
    </div>
    </BaseCard>
    </div>
  )
}

export default EditOrgGroupPage
