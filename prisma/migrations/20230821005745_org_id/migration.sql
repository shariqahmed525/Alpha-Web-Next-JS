/*
  Warnings:

  - You are about to drop the column `readableId` on the `Org` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id]` on the table `Org` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Org_readableId_key";

-- AlterTable
ALTER TABLE "Org" DROP COLUMN "readableId";

-- CreateIndex
CREATE UNIQUE INDEX "Org_id_key" ON "Org"("id");
