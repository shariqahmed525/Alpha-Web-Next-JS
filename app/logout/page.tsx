'use client'

import BaseCard from '@/components/cards/BaseCard'
import BackButton from '@/components/inputs/buttons/BackButton'
import BasicButton from '@/components/inputs/buttons/BasicButton'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React from 'react'
import { FaUserAlt } from 'react-icons/fa'

const LogOut = () => {

    const session = useSession()
    const router = useRouter()

    const handleOnSignOut = async () => {
        await signOut({ redirect: false }).then(() => {
            router.push("/");
        });
    }

    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className="max-w-md w-full ">
                <BaseCard className="flex p-4 py-12 flex-col">
                    <BackButton noText />
                    <div className='flex flex-col items-center justify-center'>
                        {
                            session?.data?.user?.image ?
                                <img src={session?.data?.user?.image} alt="profile" className="mb-5" />
                                :
                                <div className="w-24 h-24 flex items-center justify-center rounded-full bg-neutral-500 mb-5"><FaUserAlt size={25} /></div>
                        }
                        <div className="flex flex-col items-center gap-y-2 mb-4">
                            <p className="text-2xl font-bold capitalize text-white">{session?.data?.user?.name}</p>
                            <p className="text-sm text-white">{session?.data?.user?.email}</p>
                        </div>
                        <div className="mx-auto">
                            <BasicButton
                                text={"Sign Out"}
                                onClick={handleOnSignOut}
                            />
                        </div>
                    </div>
                </BaseCard>
            </div>
        </div>
    )
}

export default LogOut
