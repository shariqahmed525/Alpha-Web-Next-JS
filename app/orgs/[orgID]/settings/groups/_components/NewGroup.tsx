'use client';

import BaseCard from "@/components/cards/BaseCard"
import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton";
import UserSelectionTable from "@/components/tables/UserSelectionTable";
import { Heading, SubHeading } from "@/components/text/Headings";
import { useState } from "react";
import { Permission, PermissionScopes } from "@/lib/permissions";
import useSWRMutation from 'swr/mutation'
import { useParams, useRouter } from "next/navigation";
import { poster } from "@/lib/swrMethods";
import { CreateGroupBodyType } from "@/lib/validators/groups";
import PermissionPanel from "./PermissionPanel";
import { MdAdd } from "react-icons/md";
import { mutate } from 'swr'
import { OrgGroup } from "@prisma/client";

interface Props {
  navigate: (path: OrgGroup) => void
}

const CreateOrgGroupPage = ({ navigate }: Props) => {
  const [permissions, setPermissions] = useState<PermissionScopes[]>([])
  const [groupName, setGroupName] = useState<string>("")

  const { orgID } = useParams()

  const { trigger: createGroup } = useSWRMutation(
    `/api/org/${orgID}/groups/create`,
    poster<CreateGroupBodyType>,
    {
      onSuccess: async (data: OrgGroup) => {
        mutate(`/api/org/${orgID}/groups`)

        setPermissions([])
        setGroupName("")

        console.log(data)

        navigate(data)
      }
    }
  )

  return <div className="flex flex-col h-full space-y-2">
    <div className="w-full border-b dark:border-neutral-700">
      <Heading>Create a New Group</Heading>
    </div>
    <div className="">
      <SubHeading>Group Name</SubHeading>
      <div>
        <TextInput onChange={(e) => setGroupName(e.currentTarget.value)} />
      </div>
    </div>
    <div className="grow">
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
        icon={<MdAdd />}
        text="Create Group"
      />
    </div>
  </div>
}

export default CreateOrgGroupPage
