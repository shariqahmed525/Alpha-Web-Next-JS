'use client'

import { NextPage } from "next";
import { useRouter } from "next/navigation";
import BaseCard from "@/components/cards/BaseCard";
import { SubHeading } from "@/components/text/Headings";
import TextInput from "@/components/inputs/TextInput";
import InputLabel from "@/components/text/InputLabel";
import { signIn, useSession } from "next-auth/react";
import BasicButton from "@/components/inputs/buttons/BasicButton";
import { IoLogoGoogle } from "react-icons/io";
import { useCallback, useRef, useState } from "react";

const ERROR_MESSAGES = {
  VALID_EMAIL_OR_PASSWORD: "Please enter a valid email and password",
  INVALID_EMAIL_OR_PASSWORD: "Invalid Email or Password"

}

const BUTTON_TEXT = {
  SIGN_IN: 'Sign in with credentials',
  SIGN_UP: 'Sign up with credentials',
  SIGN_IN_WITH_GOOGLE: 'Sign in with Google'
}


const LoginPage: NextPage = () => {

  const router = useRouter()
  const [isSignInLoading , setIsSignInLoading] = useState<boolean>(false)
  const [isSignInWithGoogleLoading , setSignInWithGoogleLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [signInError, setSignInError] = useState<string | null>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const handleOnSignIn = useCallback(async () => {
    const email = emailRef.current?.value
    const password = passwordRef.current?.value

    if (!email || !password) return setError(ERROR_MESSAGES.VALID_EMAIL_OR_PASSWORD)
    try {
      setIsSignInLoading(true)
      const res = await signIn('credentials', {
        email: email,
        password: password,
        callbackUrl: `${process.env.NEXT_PUBLIC_HOSTNAME}/profile`,
        redirect: false,
      })
      setIsSignInLoading(false)
      if (res?.ok) {
        router.push('/profile')
      }
      else {
        setSignInError(ERROR_MESSAGES.INVALID_EMAIL_OR_PASSWORD)
      }
    }
    catch (err) {
      console.log("ERRRURRR", err)
    }
  }, [emailRef, passwordRef, setError, router, signIn , setIsSignInLoading])

  const handleOnSignUp = useCallback(() => {
    router.push('/signup')
  }, [router])

  const handleOnSignInWithGoogle = useCallback(async () => {
    try {
      setSignInWithGoogleLoading(true)
      const res = await signIn('google', {
        callbackUrl: `${process.env.NEXT_PUBLIC_HOSTNAME}/profile`,
        redirect: false
      })
      setSignInWithGoogleLoading(false)
    }
    catch (err) {
      console.log("ERRRURRR", err)
    }
  }, [signIn , setSignInWithGoogleLoading])

  const handleOnChange = useCallback(() => {
    setError(null)
    setSignInError(null)
  }, [setSignInError, setError])

  return <div className="h-full w-full flex items-center justify-center">
    <div className="max-w-md w-full">
      <BaseCard>
        <div className="w-full p-4 space-y-2">
          <div className="flex items-center justify-center ">
            <div className="text-2xl dark:text-neutral-200 text-neutral-100">α</div>
          </div>
          <div className="space-y-3">
            <InputLabel label="Email">
              <TextInput onChange={handleOnChange} ref={emailRef} placeholder="Enter your email address" />
            </InputLabel>
            <InputLabel label="Password">
              <TextInput onChange={handleOnChange} ref={passwordRef} type="password" placeholder="Enter your password" />
            </InputLabel>
            {
              error &&
              <div>
                <div className="text-red-500 text-xs">{error}</div>
              </div>
            }
            <div className="border dark:border-neutral-700 rounded-md">
              <BasicButton
                onClick={handleOnSignIn}
                text={BUTTON_TEXT.SIGN_IN}
                loading={isSignInLoading}
              />

              {/* <div
                className="w-20 h-10 bg-red-500"
                onClick={() =>
                  signIn('credentials')
                }
              /> */}
            </div>
            {
              signInError &&
              <div className="w-full flex justify-center">
                <div className="text-red-500 text-xs ">{signInError}</div>
              </div>
            }
            <div className="border dark:border-neutral-700 rounded-md">
              <BasicButton
                onClick={handleOnSignUp}
                text={BUTTON_TEXT.SIGN_UP}
              />
            </div>
          </div>
          <div className="flex items-center">
            <div className="grow h-0.5 dark:bg-neutral-700 rounded-full" />
            <div className="px-4 dark:text-neutral-200 text-neutral-100">
              or
            </div>
            <div className="grow h-0.5 dark:bg-neutral-700 rounded-full" />
          </div>
          <div className="border dark:border-neutral-700 rounded-md">
            <BasicButton
              text={BUTTON_TEXT.SIGN_IN_WITH_GOOGLE}
              icon={<IoLogoGoogle />}
              onClick={handleOnSignInWithGoogle}
              loading={isSignInWithGoogleLoading}
             
            />
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
}

export default LoginPage
