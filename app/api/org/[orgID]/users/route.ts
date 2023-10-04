import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { ListOrgUsers } from "@/lib/controllers/userOrg";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (_: NextRequest, { params }: { params: { orgID: string } }) => {
  const session = await getServerSession(authOptions)
  if (!session || !session.user.orgs.some(o => o.id === params.orgID))
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const orgUsers = await ListOrgUsers(params.orgID)

  return NextResponse.json(orgUsers)
}
