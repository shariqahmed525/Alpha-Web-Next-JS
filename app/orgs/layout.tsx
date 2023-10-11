import Navbar from "@/components/nav/Navbar";
import { getServerSession } from "next-auth";
import { useSession } from "next-auth/react";
import { ReactNode } from "react";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";


const AuthLayout = async ({ children }) => {
  const session = await getServerSession(authOptions)
  if (!session || !session.user) redirect('/login')

  return children
  // return <div className="flex flex-col h-screen">
  //   {/* <Navbar /> */}
  //   <div className="dark:bg-neutral-900 grow overflow-scroll">
  //     {children}
  //   </div>
  // </div>
}

export default AuthLayout
