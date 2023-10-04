import LoginButton from "@/components/auth/LoginButton";
import { NextPage } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

const LoginPage: NextPage = async () => {
  const session = await getServerSession(authOptions)

  if (session) return redirect('/orgs')

  return <div className="flex h-screen items-center justify-center">
    <LoginButton />
  </div>
}

export default LoginPage
