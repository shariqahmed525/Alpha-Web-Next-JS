'use client'

import Switch from "@/components/inputs/Switch"
import { Description } from "@/components/text/Description"
import { Heading, SubHeading } from "@/components/text/Headings"
import QuestionInput from "./QuestionInput"
import { Org } from "@prisma/client"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { EditOrgRushSettings, EditOrgRushSettingsType } from "@/lib/validators/org/edit"
import { useEffect, useState } from "react"
import useMutation from 'swr/mutation'
import { poster } from "@/lib/swrMethods"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { MdSave } from "react-icons/md"
import TextInput from "@/components/inputs/TextInput"

interface Props {
  org: Org
}

export interface Question {
  question: string
  id: number
}

const RushClientPage = ({ org }: Props) => {
  const [questions, setQuestions] = useState<Question[]>(org.rushQuestions.map(q => ({ question: q, id: Math.random() })))
  const { register, handleSubmit } = useForm({
    resolver: yupResolver(EditOrgRushSettings.omit(['rushQuestions'])),
    defaultValues: {
      rushOpen: org.rushOpen,
      rushCompletion: org.rushCompletion || undefined
    }
  })

  const { trigger } = useMutation(`/api/org/${org.id}/rush`, poster<EditOrgRushSettingsType>)

  const onSubmit = (data: Omit<EditOrgRushSettingsType, "rushQuestions">) => {
    trigger({
      rushOpen: data.rushOpen,
      rushCompletion: data.rushCompletion,
      rushQuestions: questions.map(q => q.question)
    })
  }

  return <div className="p-4 max-w-screen-md m-auto">
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-2">
      <div className="pb-4">
        <Heading>Rush Settings</Heading>
      </div>
      <div className="flex items-center">
        <div className="grow">
          <SubHeading>Accepting PNMs</SubHeading>
          <Description>Enabling this will allow people to become a PNM as long as they have the invite link</Description>
        </div>
        <div>
          <Switch {...register('rushOpen')} />
        </div>
      </div>
      <div>
        <SubHeading>Questions</SubHeading>
        <Description>All PNMs will be asked these questions when they register for rush</Description>
        <QuestionInput questions={questions} setQuestions={setQuestions} />
      </div>
      <div>
        <SubHeading>Completion Message</SubHeading>
        <Description>This text will be shown to the rushee after they register</Description>
        <TextInput {...register('rushCompletion')} />
      </div>
      <BasicButton icon={<MdSave />} text="Save" />
    </form>
  </div >
}

export default RushClientPage
