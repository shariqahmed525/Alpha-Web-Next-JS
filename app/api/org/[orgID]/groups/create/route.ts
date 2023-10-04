import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { HasPermission } from "@/lib/controllers/userOrg";
import { getServerSession } from "next-auth";
import { useRouter } from "next/router";
import { NextRequest, NextResponse } from "next/server";
import { OrgApiDynamicParams } from "../../types";
import { isValid } from "@/lib/validators/validator";
import { CreateGroup } from "@/lib/controllers/groups";
import { CreateGroupBody } from "@/lib/validators/groups";

export const POST = async (req: NextRequest, { params }: OrgApiDynamicParams) => {
  const body = await req.json()
  if (!params.orgID) return NextResponse.json({ error: 'This org does not exist' }, { status: 400 })

  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  const [data, validationError, valid] = await isValid(CreateGroupBody, body)
  if (!valid) return NextResponse.json({ error: validationError }, { status: 400 })

  const hasPermission = await HasPermission(session.user.id, params.orgID, 'group_admin')
  if (!hasPermission) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const newGroup = await CreateGroup(params.orgID, data.name, data.permissions)

  return NextResponse.json(newGroup)
}
