-- AlterTable
ALTER TABLE "User" ADD COLUMN "password" TEXT;

-- AlterTable
ALTER TABLE "UserOrg" ALTER COLUMN "standing" SET DEFAULT 'Active';
