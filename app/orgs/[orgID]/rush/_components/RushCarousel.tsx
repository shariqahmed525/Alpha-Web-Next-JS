'use client'

import TextInput from "@/components/inputs/TextInput"
import CircleButton from "@/components/inputs/buttons/CircleButton"
import { Heading } from "@/components/text/Headings"
import { RushUser } from "@prisma/client"
import { useState } from "react"
import { MdDelete, MdSend, MdThumbDown, MdThumbUp } from "react-icons/md"
import { GiFalling } from 'react-icons/gi'
import { Session } from 'next-auth'
import { DropRushServerAction } from "../_actions/drop"
import { useParams, useRouter } from "next/navigation"

interface CardProps {
  user: RushUser
  orgId: string
}

const RushCard = ({ user, orgId }: CardProps) => {
  const router = useRouter()

  return <div className="flex w-full h-full justify-center">
    <div className="max-w-md w-fit h-full flex items-center justify-end">
      <img
        src={process.env.NEXT_PUBLIC_CDN + user.picture}
        className="h-auto w-96 aspect-[9/16] rounded-md object-cover border dark:border-neutral-700"
      />
    </div>
    <div className="max-w-lg w-full p-8 pl-0">
      <div className="dark:bg-black flex flex-col border-l-0 border dark:border-neutral-700 shadow h-full rounded-r-xl">
        <div className="flex p-4">
          <div className="grow">
            <Heading>
              {user.name}
            </Heading>
          </div>
          <div>
            <CircleButton text="Drop" danger icon={<GiFalling />} onClick={async () => {
              await DropRushServerAction(orgId, user.id)
            }} />
          </div>
        </div>
        <div className="w-full border-y dark:border-neutral-700 p-4">
          <div className="flex gap-2 items-center dark:bg-neutral-800 p-2 px-4 rounded-full">
            <div>
              <MdThumbUp size={20} />
            </div>
            <div className="flex gap-0.5 w-full p-0.5 dark:bg-black rounded-full">
              <div className="w-3/4 h-2 bg-green-500 rounded-l-full" />
              <div className="grow h-2 bg-red-500 rounded-r-full" />
            </div>
            <div>
              <MdThumbDown size={20} />
            </div>
          </div>
        </div>
        <div className="grow" />
        <div className="flex gap-2 items-center p-4 border-t dark:border-neutral-700">
          <TextInput placeholder="Comment" />
          <div className="p-2 px-4 hover:dark:bg-white hover:dark:text-black transition-all cursor-pointer rounded-md">
            <MdSend size={20} />
          </div>
        </div>
      </div>
    </div>
  </div>
}

interface Props {
  rushes: RushUser[]
  session: Session
}

const RushCarousel = ({ rushes, session }: Props) => {
  const [current, setCurrent] = useState(0)
  const params = useParams()

  return <div className="w-full h-full">
    {rushes.map(r =>
      <RushCard user={r} key={r.id} orgId={String(params.orgID)} />
    )
    }
  </div>
}

export default RushCarousel
