import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Heading } from "@/components/text/Headings"
import { CacheListOrgRushUsers } from "@/lib/controllers/rush"
import { NextServerPageProps, OrgIDParam } from "@/types/pages"
import { getServerSession } from "next-auth"
import RushCarousel from "./_components/RushCarousel"
import { redirect } from "next/navigation"
import RushTable from "./_components/RushTable"

const RushPage = async ({ params }: NextServerPageProps<OrgIDParam>) => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/auth/signin')

  const rushes = await CacheListOrgRushUsers(params.orgID)

  return <div className="p-4 h-full">
    <RushCarousel rushes={rushes} session={session} />
    {/* <RushTable rushes={rushes} sess /> */}
  </div>
}

export default RushPage
