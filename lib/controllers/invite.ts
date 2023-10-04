import { prisma } from "../prisma"

export const CreateInvite = async (orgId: string, count = 1) => {
  return await prisma.orgInvite.createMany({
    data: Array
      .from({ length: count })
      .map(() => ({
        orgId
      }))
  })
}

export const ListInvites = async (orgId: string) => {
  return await prisma.orgInvite.findMany({
    where: { orgId }
  })
}

export const GetInviteAndOrg = async (inviteId: string) => {
  return await prisma.orgInvite.findUnique({
    where: { id: inviteId },
    include: { org: true }
  })
}
