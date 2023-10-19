'use client'

import BaseCard from "@/components/cards/BaseCard"
import ImageInput from "@/components/inputs/ImageInput"
import Select from "@/components/inputs/Select"
import TextInput from "@/components/inputs/TextInput"
import DangerButton from "@/components/inputs/buttons/DangerButton"
import { Description } from "@/components/text/Description"
import { SubHeading } from "@/components/text/Headings"
import MiniInputLabel from "@/components/text/MiniInputLabel"

async function sendCreateOrgRequest(url: string, { arg }: { arg: FormData }) {
  return fetch(url, {
    method: "POST",
    body: arg
  }).then(res => res.json())
}

const OrgSettingsPage = () => {
  // todos
  // get current org settings
  // update org settings
  // show save button at bottom of panel

  return (
    <div className="flex w-full h-full items-center justify-center">
      <BaseCard className="">
        <div className="w-full p-6 flex gap-y-4 flex-col items-center justify-center">
          <SubHeading>General</SubHeading>
          <div className="flex gap-x-4">
            <ImageInput imageName="logo" className="w-16 h-16" />
            <ImageInput imageName="banner" className="w-32 h-16" />
          </div>
          <div className="w-full max-w-2xl flex flex-col gap-4">
            <MiniInputLabel label="Name">
              <TextInput />
            </MiniInputLabel>
            <MiniInputLabel label="Type">
              <Select>
                <option>Fraternity</option>
                <option>Sorority</option>
                <option>Other</option>
              </Select>
            </MiniInputLabel>
          </div>
          <div className="flex flex-col items-center justify-center gap-y-3">
            <SubHeading>Delete Organization</SubHeading>
            <Description className="text-center">Deleting your organization will delete <span className="font-bold">all</span> data associated with it.<br/>Including exam bank submissions, points, etc.</Description>
            <div className="w-64 ">
              <DangerButton text="Delete Organization" />
            </div>
          </div>
        </div>
      </BaseCard>
    </div>
  )
}

export default OrgSettingsPage
