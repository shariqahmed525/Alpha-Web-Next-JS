'use client'

import LoginButton from "@/components/auth/LoginButton";
import { NextPage } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import BaseCard from "@/components/cards/BaseCard";
import { SubHeading } from "@/components/text/Headings";
import TextInput from "@/components/inputs/TextInput";
import InputLabel from "@/components/text/InputLabel";
import { signIn, useSession } from "next-auth/react";
import BasicButton from "@/components/inputs/buttons/BasicButton";
import { IoLogoGoogle } from "react-icons/io";
import { useRef } from "react";

const LoginPage: NextPage = () => {
  const session = useSession()

  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  if (session.data?.user) redirect('/orgs')

  return <div className="h-full w-full flex items-center justify-center">
    <div className="max-w-md w-full">
      <BaseCard>
        <div className="w-full p-4 space-y-2">
          <div className="space-y-2">
            <InputLabel label="Email">
              <TextInput ref={emailRef} />
            </InputLabel>
            <InputLabel label="Password">
              <TextInput ref={passwordRef} />
            </InputLabel>
            <div className="border dark:border-neutral-700 rounded-md">
              <BasicButton
                text={"Submit"}
              />
              <div
                className="w-20 h-10 bg-red-500"
                onClick={() =>
                  signIn('credentials')
                }
              />
            </div>
          </div>
          <div className="flex items-center">
            <div className="grow h-0.5 dark:bg-neutral-700 rounded-full" />
            <div className="px-4">
              or
            </div>
            <div className="grow h-0.5 dark:bg-neutral-700 rounded-full" />
          </div>
          <div className="border dark:border-neutral-700 rounded-md">
            <BasicButton
              text={"Login With Google"}
              icon={<IoLogoGoogle />}
              onClick={() => signIn('google')}
            />
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
}

export default LoginPage
