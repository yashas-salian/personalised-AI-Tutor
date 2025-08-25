/*
  Warnings:

  - You are about to drop the column `topicID` on the `subTopic` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[Name]` on the table `Topic` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `topicName` to the `subTopic` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."subTopic" DROP CONSTRAINT "subTopic_topicID_fkey";

-- AlterTable
ALTER TABLE "public"."subTopic" DROP COLUMN "topicID",
ADD COLUMN     "topicName" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Topic_Name_key" ON "public"."Topic"("Name");

-- AddForeignKey
ALTER TABLE "public"."subTopic" ADD CONSTRAINT "subTopic_topicName_fkey" FOREIGN KEY ("topicName") REFERENCES "public"."Topic"("Name") ON DELETE RESTRICT ON UPDATE CASCADE;
