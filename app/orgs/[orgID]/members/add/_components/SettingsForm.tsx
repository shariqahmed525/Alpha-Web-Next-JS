'use client'

import BaseCard from "@/components/cards/BaseCard"
import PasswordInput from "@/components/inputs/PasswordInput"
import Switch from "@/components/inputs/Switch"
import { Description } from "@/components/text/Description"
import { Heading, SubHeading } from "@/components/text/Headings"
import InviteTable from "./InviteTable"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import DangerButton from "@/components/inputs/buttons/DangerButton"
import useSWRMutation from 'swr/mutation'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { AddUserSettingsSchema, AddUserSettingsType } from "@/lib/validators/invite/settings"
import TextInput from "@/components/inputs/TextInput"
import { poster } from "@/lib/swrMethods"

interface Props {
  settings: AddUserSettingsType
  orgId: string
}

const AddOrgUsersSettingsForm = ({ settings, orgId }: Props) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(AddUserSettingsSchema),
    defaultValues: settings
  })

  const { trigger } = useSWRMutation(`/orgs/${orgId}/users/add/settings`, poster<AddUserSettingsType>)

  return <div className="w-full h-full p-8">
    <BaseCard className="max-w-screen-xl w-full m-auto">
      <form onSubmit={handleSubmit((d) => console.log(d))}>
        <div className="p-4 border-b dark:border-neutral-700">
          <Heading>Invite New Members</Heading>
        </div>
        <div className="p-4 flex items-center justify-between border-b dark:border-neutral-700 space-x-4">
          <div>
            <SubHeading>Open</SubHeading>
            <Description>Enabling this will allow people to join your organization as long as they know the password or have an invite link.</Description>
          </div>
          <Switch {...register('open')} />
        </div>
        <div className="p-4 space-y-2 border-b dark:border-neutral-700">
          <div className="flex items-center justify-between space-x-4">
            <div>
              <SubHeading>Password</SubHeading>
              <Description>People will be able to join your organization if they know the password by going to alpha.com/join.</Description>
            </div>
            <Switch {...register('enablePassword')} />
          </div>
          <div className="flex items-center justify-between">
            <SubHeading>Your Org ID</SubHeading>
            <div className="max-w-md">
              <TextInput defaultValue={orgId} className="dark:bg-neutral-800" disabled />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <SubHeading>Your Password</SubHeading>
            <div className="max-w-md">
              <TextInput {...register('password')} />
            </div>
          </div>
        </div>
        <div className="p-4 space-y-2 border-b dark:border-neutral-700">
          <div>
            <SubHeading>Invite</SubHeading>
            <Description>Generate unique invite links that will allow you to join the organization without the password.</Description>
          </div>
          <InviteTable />
        </div>
        <div className="flex space-x-4 p-4">
          <DangerButton text="Cancel" />
          <BasicButton text="Save" onClick={handleSubmit((d) => trigger(d))} />
        </div>
      </form>
    </BaseCard>
  </div>
}

export default AddOrgUsersSettingsForm
