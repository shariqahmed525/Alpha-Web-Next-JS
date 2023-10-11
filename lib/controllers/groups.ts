import { Prisma } from '@prisma/client'
import { prisma } from '../prisma'

export async function SearchOrgGroups(where: Prisma.OrgGroupWhereInput) {
  return await prisma.orgGroup.findMany({
    where
  })
}

export async function ListOrgGroups(orgId: string) {
  return await prisma.orgGroup.findMany({
    where: { orgId },
    orderBy: { name: 'asc' }
  })
}

export async function CreateGroup(orgId: string, name: string, scopes: string[]) {
  return await prisma.orgGroup.create({
    data: {
      orgId,
      name,
      scopes
    }
  })
}

export async function EditGroup(orgGroupId: string, data: Prisma.OrgGroupUpdateInput) {
  return await prisma.orgGroup.update({
    where: { id: orgGroupId },
    data
  })
}

export async function AddOrgUserToGroup(orgId: string, groupId: string, userId: string) {
  // return await prisma.orgGroup.update({
  //   where: { id: groupId },
  //   data: {
  //     users: {
  //       create: {
  //
  //       }
  //     }
  //   }
  // })
  //
  const x = await prisma.orgGroupUser.create({
    data: {
      user: {
        connect: { id: userId }
      },
      group: {
        connect: { id: groupId }
      },
      org: {
        connect: { id: orgId }
      },
      UserOrg: { connect: { userId_orgId: { userId, orgId } } }
    }
  })

  console.log(x)

  return x
}

export async function deleteGroup(groupId: string) {
  return await prisma.orgGroup.delete({
    where: { id: groupId }
  })
}
