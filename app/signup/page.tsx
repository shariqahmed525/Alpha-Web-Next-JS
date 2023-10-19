'use client';

import BaseCard from "@/components/cards/BaseCard";
import TextInput from "@/components/inputs/TextInput";
import BasicButton from "@/components/inputs/buttons/BasicButton";
import InputLabel from "@/components/text/InputLabel";
import { NextPage } from "next";
import { signIn  } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";

const FEILD_PATHS = {
    NAME: 'name',
    EMAIL: 'email',
    PASSWORD: 'password',
    VERIFY_PASSWORD: 'verifyPassword',
    MISSMATCH_PASSWORDS: 'missmatch_passwords',
    USER_FOUND: 'user_found'
}

const BUTTON_TEXT = {
    SIGN_UP: 'Sign up with credentials',
    GO_BACK: 'Go back and login'
}


const SignUpPage: NextPage = () => {

    const [isSignUpLoading , setIsSignUpLoading] = useState<boolean>(false)
    const [error, setError] = useState<[]>([])
    const nameRef = useRef<HTMLInputElement>(null)
    const emailRef = useRef<HTMLInputElement>(null)
    const passwordRef = useRef<HTMLInputElement>(null)
    const verifyPasswordRef = useRef<HTMLInputElement>(null)
    const router = useRouter();

    const handleSignIn = useCallback(async () => {
       
        const res = await signIn('credentials', {
            email: emailRef.current?.value,
            password: passwordRef.current?.value,
            callbackUrl: `${process.env.NEXT_PUBLIC_HOSTNAME}/profile`,
            redirect: false,
        })
        setIsSignUpLoading(false)
        if (res?.ok) {
            router.push('/profile')
        }
    }, [emailRef, passwordRef, setError, router, signIn])

    const handleOnSignUp = useCallback(async () => {
        setIsSignUpLoading(true)
        const name = nameRef.current?.value
        const email = emailRef.current?.value
        const password = passwordRef.current?.value
        const verifyPassword = verifyPasswordRef.current?.value

        const response = await fetch('/api/signup', {
            method: 'POST',
            body: JSON.stringify({
                name,
                email,
                password,
                verifyPassword
            })
        })
        const data = await response.json()
        data !== 'success' ? setError(data) : handleSignIn()
    }, [nameRef, emailRef, passwordRef, verifyPasswordRef, setError])

    return <div className="h-full w-full flex items-center justify-center">
        <div className="max-w-md w-full">
            <BaseCard>
                <div className="w-full p-4 space-y-2">
                    <div className="flex items-center justify-center ">
                        <div className="text-2xl dark:text-neutral-200 text-neutral-100">α</div>
                    </div>
                    <div className="space-y-3">
                        <InputLabel label="Name">
                            <TextInput onChange={() => setError([])} ref={nameRef} placeholder="Enter your name" />
                        </InputLabel>
                        {
                            error &&
                            error
                                .filter((err: any) => err?.path[0] === FEILD_PATHS.NAME)
                                .map((err: any, index) => (
                                    <div key={index} className="text-sm italic text-red-500">
                                        {err?.message}
                                    </div>
                                ))
                        }
                        <InputLabel label="Email">
                            <TextInput onChange={() => setError([])} ref={emailRef} placeholder="Enter your email address" />
                        </InputLabel>
                        {
                            error &&
                            error.filter((err: any) => err?.path[0] === FEILD_PATHS.EMAIL)
                                .map((err: any, index) => (
                                    <div key={index} className="text-sm italic text-red-500">
                                        {err?.message}
                                    </div>
                                ))
                        }
                        <InputLabel label="Password">
                            <TextInput onChange={() => setError([])} ref={passwordRef} type="password" placeholder="Enter your password" />
                        </InputLabel>
                        {
                            error &&
                            error
                                .filter((err: any) => err?.path[0] === FEILD_PATHS.PASSWORD)
                                .map((err: any, index) => (
                                    <div key={index} className="text-sm italic text-red-500">
                                        {err?.message}
                                    </div>
                                ))
                        }
                        <InputLabel label="Verify Password">
                            <TextInput ref={verifyPasswordRef} type="password" placeholder="Enter your password to verify" />
                        </InputLabel>
                        {
                            error &&
                            error
                                .filter((err: any) => err?.path[0] === FEILD_PATHS.VERIFY_PASSWORD)
                                .map((err: any, index) => (
                                    <div key={index} className="text-sm italic text-red-500">
                                        {err?.message}
                                    </div>
                                ))
                        }
                        {
                            error &&
                            error
                                .filter((err: any) => err?.path[0] === FEILD_PATHS.MISSMATCH_PASSWORDS)
                                .map((err: any, index) => (
                                    <div key={index} className="text-sm italic text-red-500">
                                        {err?.message}
                                    </div>
                                ))
                        }

                        <div className="border dark:border-neutral-700 rounded-md">
                            <BasicButton
                                onClick={handleOnSignUp}
                                text={BUTTON_TEXT.SIGN_UP}
                                loading={isSignUpLoading}
                            />

                        </div>
                        {
                            error &&
                            error
                                .filter((err: any) => err?.path[0] === FEILD_PATHS.USER_FOUND)
                                .map((err: any, index) => (
                                    <div key={index} className="text-sm italic text-red-500">
                                        {err?.message}
                                    </div>
                                ))
                        }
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
                            text={BUTTON_TEXT.GO_BACK}
                            onClick={() => router.push('/login')}
                        />
                    </div>

                </div>
            </BaseCard>
        </div>
    </div>
}

export default SignUpPage