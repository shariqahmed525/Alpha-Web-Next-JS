'use client'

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

  return <div className="w-full space-y-4">
    <div>
      <SubHeading>General</SubHeading>
      <div className="flex py-4">
        <ImageInput imageName="logo" className="w-16 h-16" />
        <ImageInput imageName="banner" className="w-32 h-16" />
      </div>
      <div className="grid grid-cols-2 w-full max-w-2xl gap-4">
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
    </div>
    <div>
      <SubHeading>Delete Organization</SubHeading>
      <Description>Deleting your organization will delete <span className="font-bold">all</span> data associated with it. Including exam bank submissions, points, etc.</Description>
      <div className="w-64 mt-4">
        <DangerButton text="Delete Organization" />
      </div>
    </div>
  </div>
}

export default OrgSettingsPage
