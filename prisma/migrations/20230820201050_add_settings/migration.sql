-- AlterTable
ALTER TABLE "Org" ADD COLUMN     "enablePassword" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "joinPassword" TEXT NOT NULL DEFAULT 'password',
ADD COLUMN     "open" BOOLEAN NOT NULL DEFAULT false;
