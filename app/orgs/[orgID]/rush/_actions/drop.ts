'use server'

import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { CacheListOrgRushUsers, DropRush } from "@/lib/controllers/rush"
import { HasPermission } from "@/lib/permissions"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"

export const DropRushServerAction = async (orgId: string, rushId: string) => {
  const session = await getServerSession(authOptions)
  if (!session) return false

  if (!HasPermission(orgId, 'rush_admin', session)) return false

  await DropRush(rushId)

  return true
}

export const ListRushes = async (orgId: string) => {
  const session = await getServerSession(authOptions)
  if (!session) return redirect('/auth/signin')

  const rushes = await CacheListOrgRushUsers(orgId)

  return rushes
}
