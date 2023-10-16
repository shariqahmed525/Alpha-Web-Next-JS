import { Prisma } from "@prisma/client";
import { prisma } from "../prisma";
import { cache } from "react";

export async function ListOrgRushUsers(orgId: string) {
  return prisma.rushUser.findMany({
    where: { orgId },
    orderBy: {
      name: 'desc'
    }
  })
}

export const CacheListOrgRushUsers = cache(ListOrgRushUsers)

export async function NewRush(data: Prisma.RushUserCreateInput) {
  return prisma.rushUser.create({
    data
  })
}

export async function DropRush(rushId: string) {
  return prisma.rushUser.delete({
    where: { id: rushId }
  })
}
