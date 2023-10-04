'use client';

import BaseCard from "@/components/cards/BaseCard"
import OrgCard from "@/components/cards/OrgTemplateCard";
import ImageInput, { SimpleImageInput } from "@/components/inputs/ImageInput";
import { RadioButtonGroupContainer, RadioButtonGroupItem } from "@/components/inputs/RadioButtonGroup";
import TextInput from "@/components/inputs/TextInput"
import Header from "@/components/text/Header"
import InputLabel from "@/components/text/InputLabel"
import { CreateOrgSchema, CreateOrgType } from "@/lib/validators/org/create"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { HslColorPicker } from 'react-colorful'
import BasicButton from "@/components/inputs/buttons/BasicButton";
import CancelButton from "@/components/inputs/buttons/CancelButton";
import { MdAddCircleOutline, MdOutlineFileUpload } from "react-icons/md";
import useSWRMutation from 'swr/mutation'
import Select from "@/components/inputs/Select";
import Spinner from "@/components/loading/Spinner";

async function sendCreateOrgRequest(url: string, { arg }: { arg: FormData }) {
  return fetch(url, {
    method: "POST",
    body: arg
  }).then(res => res.json())
}

const CreateOrgPage = () => {
  // mutation hook (calls the api)
  const { trigger, isMutating: isLoading } = useSWRMutation('/api/org/create', sendCreateOrgRequest)

  // form hook
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(CreateOrgSchema),
  })

  const onSubmit = (data: CreateOrgType) => {
    // prevent double submission
    if (isLoading) return

    const formData = new FormData()

    // images
    if (data.logo) formData.append('logo', data.logo[0])

    // json
    const json = JSON.stringify({ ...data, logo: undefined })
    formData.append('body', json)

    trigger(formData)
  }

  const [orgName, logo] = watch(['name', 'logo'])

  return <div
    className="w-screen h-screen flex flex-col items-center justify-center transition-all"
  >
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-screen-md p-4">
      <BaseCard>
        <div className="border-b dark:border-neutral-700 p-4 flex items-center">
          <div className="dark:text-white font-bold text-2xl">Create A New Organization</div>
        </div>
        <div className="border-b dark:border-neutral-700 flex items-center justify-center p-8">
          <OrgCard
            name={orgName}
            logo={
              <SimpleImageInput preview={logo && logo[0]} id="logo" {...register('logo')} />
            }
          />
        </div>
        <div className="grid grid-cols-3 gap-4 w-full p-4 items-stretch">
          <InputLabel label="Name" error={errors.name?.message}>
            <TextInput
              type="text"
              placeholder="Alpha Alpha Alpha"
              {...register('name')}
            />
          </InputLabel>
          <InputLabel label="Type">
            <Select {...register('type')}>
              <option>Fraternity</option>
              <option>Sorority</option>
              <option>Other</option>
            </Select>
          </InputLabel>
          <InputLabel label="Unique ID">
            <TextInput
              type="text"
              placeholder="abc"
              {...register('readableId')}
            />
          </InputLabel>
          <div className="col-span-3">
            <BasicButton icon={<MdAddCircleOutline size={20} />} text={'Create'} />
          </div>
        </div>
      </BaseCard>
    </form>
  </div >
}

export default CreateOrgPage
