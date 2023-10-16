import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"

const ProfilePage = async () => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/login')

  return <div>
    <div>
      <img src={session.user.image} />
    </div>
  </div>
}

export default ProfilePage
