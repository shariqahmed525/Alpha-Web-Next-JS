'use client'
import BaseCard from "@/components/cards/BaseCard"
import OrgCard from "@/components/cards/OrgTemplateCard";
import ImageInput, { SimpleImageInput } from "@/components/inputs/ImageInput";
import TextInput from "@/components/inputs/TextInput"
import InputLabel from "@/components/text/InputLabel"
import BasicButton from "@/components/inputs/buttons/BasicButton";
import { MdAddCircleOutline, MdOutlineFileUpload } from "react-icons/md";
import Select from "@/components/inputs/Select";
import { Heading } from "@/components/text/Headings";
import BackButton from "@/components/inputs/buttons/BackButton";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { File } from "buffer";
import { CreateOrgServerAction } from "../createOrg";
import { useState } from "react";

// const test = async (data: FormData) => {
//   const session = await getServerSession(authOptions)
//   if (!session) return
//
//   const image = data.get('logo')
//   if (!(image instanceof File)) return
//
//   console.log(image)
// }

const CreateOrgPage = () => {
  const [logo, setLogo] = useState<globalThis.File | null>()

  return <div className="p-4 space-y-2">
    <div>
      {/* <BackButton /> */}
      <Heading>New Org</Heading>
    </div>
    <form action={CreateOrgServerAction}>
      {logo && <img src={URL.createObjectURL(logo)} />}
      <input type="file" name="logo" onChange={(e) => setLogo(e.target.files?.item(0))} />
      <InputLabel label="Name">
        <TextInput
          type="text"
          name="name"
          placeholder="Alpha Alpha Alpha"
        />
      </InputLabel>
      <InputLabel label="Type">
        <Select name="type">
          <option>Fraternity</option>
          <option>Sorority</option>
          <option>Other</option>
        </Select>
      </InputLabel>
      <InputLabel label="Unique ID">
        <TextInput
          name="id"
          type="text"
          placeholder="abc"
        />
      </InputLabel>
    </form>
  </div>
}

export default CreateOrgPage
