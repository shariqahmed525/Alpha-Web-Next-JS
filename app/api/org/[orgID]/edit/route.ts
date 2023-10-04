
import { EditOrg } from "@/lib/controllers/org"
import { StorageUploadOrgLogo } from "@/lib/storage/org"
import { isValid } from "@/lib/validators/validator"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"
import { formdata } from "@/lib/formdata"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { HasPermission } from "@/lib/controllers/userOrg"
import { EditOrgFieldsSchema } from "@/lib/validators/org/edit"
import { StorageUploadOrgBanner } from "@/lib/storage/org"
import { UUIDSchema } from "@/lib/validators/uuid"

export const POST = async (req: NextRequest, { params }: { params: { orgID: string } }) => {
  // ensure logged in
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  // ensure has admin permission
  const hasPermission = await HasPermission(session.user.id, 'admin')
  if (!hasPermission) return NextResponse.json({ error: 'Not authorized' }, { status: 401 })

  // parse incoming data
  const { fields, files } = await formdata(req, 'body', ['logo', 'banner'])
  const { logo, banner } = files

  // validate incoming data
  const [data, validationError, valid] = await isValid(EditOrgFieldsSchema, fields)
  if (!valid) return NextResponse.json({ error: validationError }, { status: 400 })

  // upload the logo if there is one
  let logoKey: string | undefined
  if (logo.length !== 0) {
    const { buffer, mime } = logo[0]

    logoKey = await StorageUploadOrgLogo(orgID, buffer, mime)
  }

  // update the banner if there is one
  let bannerKey: string | undefined
  if (banner.length !== 0) {
    const { buffer, mime } = banner[0]

    bannerKey = await StorageUploadOrgBanner(orgID, buffer, mime)
  }

  // get name and type from data
  const { name, type } = data

  // create the org in the database
  const newOrg = await EditOrg(orgID, {
    name,
    type,
    logo: logoKey,
    banner: bannerKey,
  })

  return NextResponse.json(newOrg, { status: 200 })
}
