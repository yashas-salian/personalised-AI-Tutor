/*
  Warnings:

  - A unique constraint covering the columns `[Name]` on the table `subTopic` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."subTopic" ADD COLUMN     "isWeak" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "score" INTEGER NOT NULL DEFAULT -1;

-- CreateIndex
CREATE UNIQUE INDEX "subTopic_Name_key" ON "public"."subTopic"("Name");
