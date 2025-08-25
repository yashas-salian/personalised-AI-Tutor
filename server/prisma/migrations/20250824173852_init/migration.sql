-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "Username" TEXT NOT NULL,
    "Email" TEXT NOT NULL,
    "Password" TEXT NOT NULL,
    "Std" TEXT NOT NULL,
    "Level" TEXT NOT NULL DEFAULT 'Beginner',

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Topic" (
    "id" SERIAL NOT NULL,
    "userID" INTEGER NOT NULL,
    "Name" TEXT NOT NULL,
    "currentLevel" TEXT NOT NULL DEFAULT 'Beginner',

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."subTopic" (
    "id" SERIAL NOT NULL,
    "topicID" INTEGER NOT NULL,
    "Name" TEXT NOT NULL,
    "Ytlinks" TEXT NOT NULL,
    "PracticeQ" TEXT NOT NULL,

    CONSTRAINT "subTopic_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_Email_key" ON "public"."User"("Email");

-- CreateIndex
CREATE UNIQUE INDEX "User_Password_key" ON "public"."User"("Password");

-- AddForeignKey
ALTER TABLE "public"."Topic" ADD CONSTRAINT "Topic_userID_fkey" FOREIGN KEY ("userID") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."subTopic" ADD CONSTRAINT "subTopic_topicID_fkey" FOREIGN KEY ("topicID") REFERENCES "public"."Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
