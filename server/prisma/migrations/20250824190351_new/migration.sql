/*
  Warnings:

  - You are about to drop the column `PracticeQ` on the `subTopic` table. All the data in the column will be lost.
  - You are about to drop the column `Ytlinks` on the `subTopic` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."subTopic" DROP COLUMN "PracticeQ",
DROP COLUMN "Ytlinks";
