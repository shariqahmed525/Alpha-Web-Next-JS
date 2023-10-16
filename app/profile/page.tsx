import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import { ListUserOrgs } from "@/lib/controllers/userOrg"
import { Heading } from "@/components/text/Headings"
import Link from "next/link"
import OrgCard from "@/components/cards/OrgCard"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { MdAdd } from "react-icons/md"

const UserPage = async () => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/login')

  const userOrgs = await ListUserOrgs(session.user.id)

  return <div className="p-4 w-full space-y-2">
    Home
  </div>
}

export default UserPage
