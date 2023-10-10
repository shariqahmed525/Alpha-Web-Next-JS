-- CreateTable
CREATE TABLE "RushUser" (
    "id" TEXT NOT NULL,
    "questionAnswers" JSONB[],
    "orgId" TEXT,

    CONSTRAINT "RushUser_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "RushUser" ADD CONSTRAINT "RushUser_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Org"("id") ON DELETE SET NULL ON UPDATE CASCADE;
