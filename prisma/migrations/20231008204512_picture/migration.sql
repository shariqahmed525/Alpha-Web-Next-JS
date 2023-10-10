/*
  Warnings:

  - Added the required column `picture` to the `RushUser` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "RushUser" ADD COLUMN     "picture" TEXT NOT NULL;
