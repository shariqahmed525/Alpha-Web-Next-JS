import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/route";
import { GetOrg } from "@/lib/controllers/org";
import { OrgApiDynamicParams } from "./types";

export const GET = async (_: NextRequest, { params }: OrgApiDynamicParams) => {
  const session = await getServerSession(authOptions)
  if (!session || session.user.orgs.some(o => o.id !== params.orgID))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const org = await GetOrg(params.orgID)
  if (!org)
    return NextResponse.json({ error: "Not Found" }, { status: 404 })

  return NextResponse.json(org)
}
