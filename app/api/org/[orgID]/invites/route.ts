import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { CreateInvite, ListInvites } from "@/lib/controllers/invite";
import { CreateInviteSchema } from "@/lib/validators/invite/create";
import { isValid } from "@/lib/validators/validator";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export type ListInvitesResponse = Awaited<ReturnType<typeof ListInvites>>

export const GET = async (req: NextRequest, { params }: { params: { orgID: string } }) => {
  // check permissions
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  const invites = await ListInvites(params.orgID)

  return NextResponse.json(invites)
}

export interface CreateInviteRequest {
  count: number
}

export const POST = async (req: NextRequest, { params }: { params: { orgID: string } }) => {
  const body = await req.json()

  const [data, validationError, valid] = await isValid(CreateInviteSchema, body)
  if (!valid) return NextResponse.json({ error: validationError }, { status: 400 })

  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  const invites = await CreateInvite(params.orgID, data.count)

  return NextResponse.json(invites)
}
