import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { HasPermission } from "@/lib/controllers/userOrg"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"
import { isValid } from "@/lib/validators/validator"
import { OrgApiDynamicParams } from "../types"
import { EditOrg } from "@/lib/controllers/org"
import { EditOrgRushSettings } from "@/lib/validators/org/edit"
import { NewRushBody } from "@/lib/validators/rush"
import { NewRush } from "@/lib/controllers/rush"
import { formdata } from "@/lib/formdata"
import { StorageUploadRushPicture } from "@/lib/storage/org"
import { createId } from '@paralleldrive/cuid2'
import { fileTypeFromBuffer } from 'file-type'

export const PUT = async (req: NextRequest, { params }: OrgApiDynamicParams) => {
  const body = await req.json()
  if (!params.orgID)
    return NextResponse.json(
      { error: "This org does not exist" },
      { status: 400 }
    )

  const session = await getServerSession(authOptions)
  if (!session)
    return NextResponse.json({ error: "Not logged in" }, { status: 401 })

  const [data, validationError, valid] = await isValid(NewRushBody, body)
  if (!valid)
    return NextResponse.json({ error: validationError }, { status: 400 })

  // create a uuid for the new org
  const id = createId()

  const buffer = Buffer.from(data.picture.split(',')[1], 'base64')
  const mime = await fileTypeFromBuffer(buffer)

  if (!mime || mime.mime !== 'image/jpeg') return NextResponse.json({ error: 'Invalid file type' }, { status: 400 })

  const picture = await StorageUploadRushPicture(id, buffer, mime.mime)

  const r = await NewRush({
    id,
    picture,
    name: data.name,
    phone: data.phone,
    grade: data.grade,
    questionAnswers: data.questionAnswers,
    org: { connect: { id: params.orgID } }
  })

  console.log(r)

  return NextResponse.json({ ok: true })
}

export const POST = async (
  req: NextRequest,
  { params }: OrgApiDynamicParams
) => {
  const body = await req.json()
  if (!params.orgID)
    return NextResponse.json(
      { error: "This org does not exist" },
      { status: 400 }
    )

  const session = await getServerSession(authOptions)
  if (!session)
    return NextResponse.json({ error: "Not logged in" }, { status: 401 })

  const [data, validationError, valid] = await isValid(EditOrgRushSettings, body)
  if (!valid)
    return NextResponse.json({ error: validationError }, { status: 400 })

  const hasPermission = await HasPermission(
    session.user.id,
    params.orgID,
    "rush_admin"
  )
  if (!hasPermission)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const d = await EditOrg(params.orgID, {
    rushOpen: data.rushOpen,
    rushCompletion: data.rushCompletion,
    rushQuestions: data.rushQuestions,
  })

  console.log(d)

  return NextResponse.json({
    redirect: { destination: `/orgs/${params.orgID}/groups`, permanent: false },
  })
}
