import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import BaseCard from "@/components/cards/BaseCard"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { Description } from "@/components/text/Description"
import { Heading } from "@/components/text/Headings"
import { GetInviteAndOrg } from "@/lib/controllers/invite"
import { getServerSession } from "next-auth"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { NextRequest } from "next/server"
import AcceptButton from "./_components/AcceptButton"


const AcceptingInvitePage = async ({ params }: { params: { inviteID: string } }) => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/')

  const invite = await GetInviteAndOrg(params.inviteID)
  if (!invite) return redirect('/')

  // if already in org, redirect to org page
  if (session.user.orgs.some(o => o.id === invite.org.id)) console.log('already in')

  return <div className="flex items-center justify-center h-screen w-full">
    <BaseCard className="max-w-md w-full flex flex-col items-center justify-center space-y-4 p-4">
      {invite.org.logo && <img src={process.env.NEXT_PUBLIC_CDN + invite.org.logo} alt="org logo" />}
      <Heading>{invite.org.name}</Heading>
      <Description className="text-center">You have been invited to join {invite.org.name}.</Description>
      <AcceptButton inviteID={invite.id} />
    </BaseCard>
  </div>

}

export default AcceptingInvitePage
