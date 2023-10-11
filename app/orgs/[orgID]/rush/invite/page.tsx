import BaseCard from "@/components/cards/BaseCard"
import { GetOrg } from "@/lib/controllers/org"
import { NextServerPageProps, OrgIDParam } from "@/types/pages"
import QRCode from 'react-qr-code'

import { redirect } from "next/navigation"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { MdDownload, MdFullscreen } from "react-icons/md"
import ClientInvite from "./_components/ClientInvite"

const InviteRushPage = async ({ params }: NextServerPageProps<OrgIDParam>) => {
  const org = await GetOrg(params.orgID)

  if (!org) redirect('/orgs')

  return <ClientInvite org={org} />
}

export default InviteRushPage
