import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { ListOrgGroups } from "@/lib/controllers/groups";
import { HasPermission, ListOrgUsers } from "@/lib/controllers/userOrg";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (_: NextRequest, { params }: { params: { orgID: string } }) => {
  const session = await getServerSession(authOptions)
  if (!session)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const hasPermission = await HasPermission(session.user.id, params.orgID, 'group_admin')
  if (!hasPermission)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const orgGroups = await ListOrgGroups(params.orgID)

  return NextResponse.json(orgGroups)
}
