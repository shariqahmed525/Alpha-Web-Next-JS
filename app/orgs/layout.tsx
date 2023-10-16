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
}

export default AuthLayout
