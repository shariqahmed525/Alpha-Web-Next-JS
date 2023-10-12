-- AlterTable
ALTER TABLE "Org" ADD COLUMN     "rushCompletion" TEXT NOT NULL DEFAULT 'Your response has been recorded',
ADD COLUMN     "rushOpen" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "rushQuestions" JSONB[];
