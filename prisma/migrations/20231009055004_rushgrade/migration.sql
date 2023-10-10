/*
  Warnings:

  - Added the required column `grade` to the `RushUser` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "RushUser" ADD COLUMN     "grade" TEXT NOT NULL;
