import { SearchOrgGroups } from "@/lib/controllers/groups";
import { GetInviteAndOrg } from "@/lib/controllers/invite";
import { EditOrg } from "@/lib/controllers/org";
import { AcceptInviteSchema } from "@/lib/validators/invite/join";
import { isValid } from "@/lib/validators/validator";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const session = await getServerSession()
  if (!session) return { status: 401, body: { error: 'Not logged in' } }

  const body = await req.json()
  const [data, validationError, valid] = await isValid(AcceptInviteSchema, body)
  if (!valid) return { status: 400, body: { error: validationError } }

  const invite = await GetInviteAndOrg(data.inviteID)
  if (!invite) return NextResponse.json({ error: "Not Found" }, { status: 404 })

  const defaultGroup = await SearchOrgGroups({
    orgId: invite.orgId,

  })

  await EditOrg(invite.orgId, {
    users: {
      create: {
        userId: session.user.id,
      }
    }
  })



}
