-- AlterTable
ALTER TABLE "Gallery" ADD COLUMN     "materials" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- DropEnum
DROP TYPE "PostType";

-- CreateTable
CREATE TABLE "InboundMessage" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "message" TEXT,
    "theme" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "InboundMessage_pkey" PRIMARY KEY ("id")
);
