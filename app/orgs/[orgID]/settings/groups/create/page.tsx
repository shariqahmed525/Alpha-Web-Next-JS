'use client';

import BaseCard from "@/components/cards/BaseCard"
import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton";
import UserSelectionTable from "@/components/tables/UserSelectionTable";
import { Heading, SubHeading } from "@/components/text/Headings";
import { useState } from "react";
import PermissionPanel from "../_components/PermissionPanel";
import { Permission, PermissionScopes } from "@/lib/permissions";
import useSWRMutation from 'swr/mutation'
import { useParams, useRouter } from "next/navigation";
import { poster } from "@/lib/swrMethods";
import { CreateGroupBodyType } from "@/lib/validators/groups";
import BackButton from "@/components/inputs/buttons/BackButton";

const CreateOrgGroupPage = () => {
  const [permissions, setPermissions] = useState<PermissionScopes[]>([])
  const [groupName, setGroupName] = useState<string>("")

  const { orgID } = useParams()
  const router = useRouter()

  const { trigger: createGroup } = useSWRMutation(
    `/api/org/${orgID}/groups/create`,
    poster<CreateGroupBodyType>,
    {
      onSuccess: () => router.push(`/orgs/${orgID}/groups`)
    }
  )

  return <div className="flex flex-col h-full space-y-2">
    <div className="w-full">
      <BackButton />
      <Heading>New Group</Heading>
    </div>
    <div>
      <SubHeading>Group Name</SubHeading>
      <div>
        <TextInput onChange={(e) => setGroupName(e.currentTarget.value)} />
      </div>
    </div>
    <div>
      <SubHeading>Permissions</SubHeading>
      <PermissionPanel permissions={permissions} setPermissions={setPermissions} />
    </div>
    <div className="w-full">
      <BasicButton
        onClick={() =>
          createGroup({
            name: groupName,
            permissions: permissions
          })
        }
        text="Create Group"
      />
    </div>
  </div>
}

export default CreateOrgGroupPage
