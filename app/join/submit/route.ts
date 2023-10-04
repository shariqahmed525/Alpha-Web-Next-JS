import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { FindOrg, JoinOrg } from "@/lib/controllers/org";
import { isValid } from "@/lib/validators/validator";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { JoinOrgSchema } from "../_lib/validator";
import { UserAlreadyInOrg } from "@/lib/controllers/userOrg";

export const POST = async (req: NextRequest) => {
  // ensure logged in
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  // validate incoming data
  const body = await req.json()
  const [data, validationError, valid] = await isValid(JoinOrgSchema, body)
  if (!valid) return NextResponse.json({ error: validationError }, { status: 400 })

  const { readableId, password } = data

  const org = await FindOrg({ id: readableId })
  if (!org) return NextResponse.json({ error: 'Org not found' }, { status: 404 })
  if (!org.open || !org.enablePassword) return NextResponse.json({ error: 'Org not accepting invites' }, { status: 400 })

  // check if already in org
  const userOrg = await UserAlreadyInOrg(org.id, session.user.id)
  if (userOrg) return NextResponse.json({ error: 'Already in org' }, { status: 400 })

  // check password
  if (org.joinPassword !== password) return NextResponse.json({ error: 'Incorrect password' }, { status: 400 })

  // add user to org
  await JoinOrg(org.id, session.user.id)

  return NextResponse.json({ ok: true })

}
