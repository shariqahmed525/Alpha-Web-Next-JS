import { prisma } from "../prisma";
import { Prisma } from '@prisma/client'

export async function GetUserOrgAndOrg(userId: string, orgId: string) {
  return await prisma.userOrg.findUnique({
    where: {
      userId_orgId: {
        orgId,
        userId
      }
    },
    include: {
      org: true
    }
  })
}

export async function GetOrgUserWithPermission(userId: string, orgId: string, scope: string) {
  return await prisma.userOrg.findFirst({
    where: {
      userId,
      orgId,
      OR: [
        // user is in a group with the specific scope
        {
          groups: {
            some: {
              group: {
                scopes: {
                  has: scope
                }
              }
            }
          }
        },
        // user is an owner
        {
          owner: true
        }
      ]
    },
    include: {
      org: true
    }
  })
}

export type GetUserOrgAndOrgType = Prisma.UserOrgGetPayload<{ include: { org: true } }>

export function ListOrgUsers(orgId: string, extended = false) {
  return prisma.userOrg.findMany({
    where: {
      orgId
    },
    orderBy: {
      joinedAt: 'asc'
    },
    include: {
      user: true,
      groups: extended
    }
  })
}

export type UserOrgAndUserType = Prisma.UserOrgGetPayload<{ include: { user: true } }>

export function ListUserOrgs(userId: string) {
  const userOrgs = prisma.userOrg.findMany({
    where: {
      userId
    },
    include: {
      org: true
    }
  })

  return userOrgs
}

export async function HasPermission(userId: string, orgId: string, scope = 'admin') {
  const userOrg = await prisma.userOrg.findFirst({
    where: {
      userId,
      orgId,
      OR: [
        // user is in a group with the specific scope
        {
          groups: {
            some: {
              group: {
                scopes: {
                  has: scope
                }
              }
            }
          }
        },
        // user is an owner
        {
          owner: true
        }
      ]
    },
  })

  if (!userOrg) return false

  return true
}

export async function UserAlreadyInOrg(orgId: string, userId: string) {
  return await prisma.userOrg.findFirst({
    where: { userId, orgId }
  })
}
