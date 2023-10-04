import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { HasPermission } from "@/lib/controllers/userOrg";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { NextServerPageProps, OrgIDParam } from "@/types/pages";
import { prisma } from "@/lib/prisma";

export const GET = async (req: NextRequest, { params }: NextServerPageProps<OrgIDParam & { orgGroupId: string }>) => {
  const { orgID, orgGroupId } = params
  if (!orgID || !orgGroupId)
    return NextResponse.json({ error: 'Group not found!' })

  // ensure logged in
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  // ensure has admin permission
  const hasPermission = await HasPermission(session.user.id, orgID, 'group_admin')
  if (!hasPermission) return NextResponse.json({ error: 'Not authorized' }, { status: 401 })

  const group = await prisma.orgGroup.findFirst({ where: { id: orgGroupId, orgId: orgID } })
  if (!group) return NextResponse.json({ error: 'Group not found!' })

  return NextResponse.json(group)
}
