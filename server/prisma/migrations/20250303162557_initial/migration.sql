-- CreateTable
CREATE TABLE "EmailJob" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "jsonContent" JSONB,
    "htmlContent" TEXT NOT NULL,
    "scheduleAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmailJob_pkey" PRIMARY KEY ("id")
);
