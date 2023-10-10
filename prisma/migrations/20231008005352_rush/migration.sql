/*
  Warnings:

  - Added the required column `color` to the `OrgGroup` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Org" ADD COLUMN     "rushOpen" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "rushQuestions" TEXT[];

-- AlterTable
ALTER TABLE "OrgGroup" ADD COLUMN     "color" TEXT NOT NULL;
