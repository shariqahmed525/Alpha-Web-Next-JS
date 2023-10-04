/*
  Warnings:

  - You are about to drop the `_OrgGroupToUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_OrgGroupToUser" DROP CONSTRAINT "_OrgGroupToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_OrgGroupToUser" DROP CONSTRAINT "_OrgGroupToUser_B_fkey";

-- DropTable
DROP TABLE "_OrgGroupToUser";

-- CreateTable
CREATE TABLE "OrgGroupUser" (
    "groupId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "OrgGroupUser_pkey" PRIMARY KEY ("userId","groupId")
);

-- AddForeignKey
ALTER TABLE "OrgGroupUser" ADD CONSTRAINT "OrgGroupUser_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "OrgGroup"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrgGroupUser" ADD CONSTRAINT "OrgGroupUser_userId_groupId_fkey" FOREIGN KEY ("userId", "groupId") REFERENCES "UserOrg"("userId", "orgId") ON DELETE RESTRICT ON UPDATE CASCADE;
