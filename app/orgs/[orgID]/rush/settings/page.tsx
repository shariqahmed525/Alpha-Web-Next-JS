import Switch from "@/components/inputs/Switch"
import { Description } from "@/components/text/Description"
import { Heading, SubHeading } from "@/components/text/Headings"
import QuestionInput from "./_components/QuestionInput"
import RushClientPage from "./_components/RushClientPage"
import { CacheGetOrg, UpdateOrg } from "@/lib/controllers/org"
import { redirect } from "next/navigation"
import { NextServerPageProps, OrgIDParam } from "@/types/pages"

const OrgRushSettingsPage = async ({ params }: NextServerPageProps<OrgIDParam>) => {
  const org = await CacheGetOrg(params.orgID)

  if (!org) redirect('/orgs')

  return <RushClientPage org={org} />
}

export default OrgRushSettingsPage
