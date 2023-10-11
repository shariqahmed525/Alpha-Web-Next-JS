import BaseCard from "@/components/cards/BaseCard"
import { Heading } from "@/components/text/Headings"
import { CacheGetOrg } from "@/lib/controllers/org"
import { NextServerPageProps, OrgIDParam } from "@/types/pages"
import { redirect, useParams } from "next/navigation"

const RushSuccessPage = async ({ params }: NextServerPageProps<OrgIDParam>) => {
  const org = await CacheGetOrg(params.orgID)

  if (!org) return redirect('/orgs')

  return <div className="flex items-center justify-center h-full">
    <div className="max-w-md">
      <BaseCard>
        <div className="flex flex-col items-center justify-center border-b dark:border-neutral-700 p-4">
          {org.logo && <img src={process.env.NEXT_PUBLIC_CDN + org.logo} className="w-32 h-32" />}
          <Heading>{org.name}</Heading>
        </div>
        <div className="p-4 text-center">
          You have successfully submitted your rush form. You will be contacted shortly.
        </div>
      </BaseCard>
    </div>
  </div>
}

export default RushSuccessPage
