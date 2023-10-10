/*
  Warnings:

  - Added the required column `name` to the `RushUser` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `RushUser` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "RushUser" ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL;
