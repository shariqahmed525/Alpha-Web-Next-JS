'use client'

import BaseCard from "@/components/cards/BaseCard"
import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { Heading } from "@/components/text/Headings"
import InputLabel from "@/components/text/InputLabel"
import { poster } from "@/lib/swrMethods"
import useSWRMutation from 'swr/mutation'
import { JoinOrgSchema, JoinOrgSchemaType } from "./_lib/validator"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { useRouter } from "next/navigation"

const JoinOrgPage = () => {
  const router = useRouter()

  const { register, handleSubmit, watch } = useForm({ resolver: yupResolver(JoinOrgSchema) })

  const orgId = watch('readableId')

  const { trigger } = useSWRMutation(
    '/join/submit',
    poster<JoinOrgSchemaType>,
    {
      onSuccess: () => router.replace(`/orgs/${orgId}`)
    }
  )

  return <div className="w-screen h-screen flex items-center justify-center">
    <BaseCard className="max-w-xl p-4">
      <Heading>Join an Org</Heading>
      <form className="space-y-2">
        <InputLabel label="Org ID">
          <TextInput {...register('readableId')} />
        </InputLabel>
        <InputLabel label="Password">
          <TextInput {...register('password')} />
        </InputLabel>
        <BasicButton text="Join" onClick={handleSubmit((d) => trigger(d))} />
      </form>
    </BaseCard>
  </div>
}

export default JoinOrgPage
