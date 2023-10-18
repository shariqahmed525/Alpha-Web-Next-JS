'use client'

import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import BaseCard from "@/components/cards/BaseCard"
import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import InputLabel from "@/components/text/InputLabel"
import { getServerSession } from "next-auth"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { useCallback, useRef, useState } from "react"
import { FaUserAlt } from 'react-icons/fa'

const ProfilePage = () => {
  const session = useSession()
  const { update: sessionUpdate } = useSession()

  const nameRef = useRef<HTMLInputElement>(null)

  const [isUpdateLoading , setIsUpdateLoading] = useState<boolean>(false)
  const [name, setName] = useState<string | null | undefined>(session?.data?.user?.name)
  const [isEditPressed, setIsEditPressed] = useState(() => false)
  
  if (!session) return redirect('/login')

  const handleOnEditPress = useCallback(async () => {
    setIsEditPressed(true)
  }, [setIsEditPressed])

  const handleOnUpdatePress = useCallback(async () => {
    setIsUpdateLoading(true)
    try {
      const res = await fetch('/api/user', {
        method: 'PUT',
        body: JSON.stringify({
          name: name,
          email: session?.data?.user?.email,
          id: session?.data?.user?.id
        })
      })
      const data = await res.json()
      if (data.name === name) {
        sessionUpdate({
          user: {
            ...session?.data?.user,
            name: name
          }
        })
      }
      setIsUpdateLoading(false)
      setIsEditPressed(false)
    }
    catch (err) {
      console.log("ERRRURRR", err)
    }
  }, [setIsEditPressed, name])

  const handleOnChange = useCallback(() => {
    setName(nameRef?.current?.value)
  }, [setName])

  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="max-w-md w-full ">
        <BaseCard className="flex items-center p-4 py-12 flex-col">
          {
            session?.data?.user?.image ?
              <img src={session?.data?.user?.image} alt="profile" className="mb-5" />
              :
              <div className="w-24 h-24 flex items-center justify-center rounded-full bg-neutral-500 mb-5"><FaUserAlt size={25} /></div>
          }
          <div className="flex flex-col gap-y-2 mb-4">
            {
              isEditPressed ?
                <TextInput onChange={handleOnChange} ref={nameRef} placeholder="Enter name to update" />
                :
                <h1 className="text-2xl font-bold capitalize">{session?.data?.user?.name}</h1>
            }
            <p className="text-sm">{session?.data?.user?.email}</p>
          </div>
          <div className="mx-auto">
            <BasicButton
              text={isEditPressed ? "Update Profile" : "Edit Profile"}
              onClick={isEditPressed ? handleOnUpdatePress : handleOnEditPress}
              loading={isUpdateLoading}
            />
          </div>
        </BaseCard>
      </div>
    </div>
  )
}

export default ProfilePage
