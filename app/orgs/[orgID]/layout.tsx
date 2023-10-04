import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import OrgNavbar from '@/components/nav/org/Sidebar';
import { GetOrg } from '@/lib/controllers/org';
import { GetUserOrgAndOrg } from '@/lib/controllers/userOrg';
import { getServerSession } from 'next-auth';
import { redirect, useParams } from 'next/navigation';
import { ReactNode, cache } from 'react';

const CacheGetOrg = cache((userId: string, orgId: string) => GetUserOrgAndOrg(userId, orgId))

const OrgLayout = async ({ children, params }: { children: ReactNode, params: { orgID: string } }) => {
  // get user session and check if a member
  const session = await getServerSession(authOptions)
  if (!session || !session.user.orgs.some(o => o.id === params.orgID))
    return redirect('/orgs')

  // get org
  const org = await CacheGetOrg(session.user.id, params.orgID)

  return <div className="flex flex-col h-full">
    <OrgNavbar orgUser={org} />
    <div className="grow">
      {children}
    </div>
  </div>
}

export default OrgLayout
