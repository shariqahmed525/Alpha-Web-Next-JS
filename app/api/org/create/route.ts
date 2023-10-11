import { CreateOrg, IsOrgIDUnique } from "@/lib/controllers/org"
import { StorageUploadOrgLogo } from "@/lib/storage/org"
import { CreateOrgFieldsSchema } from "@/lib/validators/org/create"
import { isValid } from "@/lib/validators/validator"
import { getServerSession } from "next-auth"
import { authOptions } from "../../auth/[...nextauth]/route"
import { NextRequest, NextResponse } from "next/server"
import { formdata } from "@/lib/formdata"
import { createId } from "@paralleldrive/cuid2"
import { AddOrgUserToGroup } from "@/lib/controllers/groups"

export const POST = async (req: NextRequest) => {
  // ensure logged in
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  // parse incoming data
  const { fields, files: allFiles } = await formdata(req, 'body', ['logo'])
  const files = allFiles['logo']

  // validate incoming data
  const [data, validationError, valid] = await isValid(CreateOrgFieldsSchema, fields)
  if (!valid) return NextResponse.json({ error: validationError }, { status: 400 })

  // ensure unique readable id is unique
  const readIdCount = await IsOrgIDUnique(data.readableId)
  if (readIdCount !== 0) return NextResponse.json({ error: 'Readable ID is not unique' }, { status: 400 })

  // create a uuid for the new org
  const id = data.readableId
  const defaultGroupId = createId()

  // upload the logo if there is one
  let logo: string | undefined
  if (files.length !== 0) {
    const { buffer, mime } = files[0]

    logo = await StorageUploadOrgLogo(id, buffer, mime)
  }

  // get name and type from data
  const { name, type } = data

  // create the org in the database
  const newOrg = await CreateOrg({
    id,
    logo,
    name,
    type,
    // connect the owner to the org
    owner: { connect: { id: session.user.id } },
    // add owner as a user
    users: {
      create: {
        owner: true,
        user: { connect: { id: session.user.id } }
      }
    },
    groups: {
      create: {
        id: defaultGroupId,
        name: 'All Members',
        scopes: [],
        defaultGroup: true,
      }
    },
    memberCount: 1,
  })

  await AddOrgUserToGroup(id, defaultGroupId, session.user.id)

  return NextResponse.json(newOrg, { status: 200 })
}
