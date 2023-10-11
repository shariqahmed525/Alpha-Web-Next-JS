import { Prisma } from '@prisma/client'
import { prisma } from '../prisma'
import { cache } from 'react'


export async function GetOrg(id: string) {
  return await prisma.org.findUnique({
    where: { id }
  })
}

export const CacheGetOrg = cache((orgId: string) => GetOrg(orgId))

export async function FindOrg(where: Prisma.OrgWhereInput) {
  return await prisma.org.findFirst({ where })
}

export async function CreateOrg(data: Prisma.OrgCreateInput) {
  return await prisma.org.create({
    data
  })
}

export async function EditOrg(orgID: string, data: Prisma.OrgUpdateInput) {
  return await prisma.org.update({
    where: { id: orgID },
    data
  })
}

export async function IsOrgIDUnique(id: string) {
  return await prisma.org.count({
    where: { id }
  })
}

export async function JoinOrg(orgId: string, userId: string) {
  return await prisma.org.update({
    where: { id: orgId },
    data: {
      users: {
        create: {
          userId
        }
      }
    }
  })
}
