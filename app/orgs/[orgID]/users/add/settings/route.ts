import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { EditOrg } from "@/lib/controllers/org";
import { HasPermission } from "@/lib/controllers/userOrg";
import { AddUserSettingsSchema } from "@/lib/validators/invite/settings";
import { UUIDSchema } from "@/lib/validators/uuid";
import { isValid } from "@/lib/validators/validator";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import argon2 from 'argon2'

export const POST = async (req: NextRequest, { params }: { params: { orgID: string } }) => {
  // ensure logged in
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  // ensure has admin permission
  // const hasPermission = await HasPermission(session.user.id, 'admin')
  // if (!hasPermission) return NextResponse.json({ error: 'Not authorized' }, { status: 401 })

  // validate incoming data
  const body = await req.json()
  console.log(body)
  const [data, validationError, valid] = await isValid(AddUserSettingsSchema, body)
  if (!valid) return NextResponse.json({ error: validationError }, { status: 400 })

  console.log(body)

  // set settings
  await EditOrg(params.orgID, {
    open: data.open,
    enablePassword: data.enablePassword,
    joinPassword: data.password
  })

  return NextResponse.json({ ok: true })

}
