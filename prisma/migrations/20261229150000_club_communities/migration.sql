CREATE TYPE "ClubPostScope" AS ENUM ('LOCAL', 'NETWORK');
CREATE TYPE "ExecutiveStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

ALTER TABLE "User"
  ADD COLUMN IF NOT EXISTS "clubPosts" TEXT[];

CREATE TABLE "ClubCommunityMembership" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "clubId" TEXT NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ClubCommunityMembership_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ClubCommunityMembership_userId_clubId_key" ON "ClubCommunityMembership"("userId", "clubId");
CREATE TABLE "ClubExecutive" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "clubId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "status" "ExecutiveStatus" NOT NULL DEFAULT 'PENDING',
  "verifiedAt" TIMESTAMP(3),
  "verifiedByUserId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ClubExecutive_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ClubExecutive_userId_clubId_key" ON "ClubExecutive"("userId", "clubId");
CREATE TABLE "ClubPost" (
  "id" TEXT NOT NULL,
  "clubId" TEXT NOT NULL,
  "authorId" TEXT NOT NULL,
  "scope" "ClubPostScope" NOT NULL DEFAULT 'NETWORK',
  "title" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ClubPost_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "ClubPost_clubId_scope_createdAt_idx" ON "ClubPost"("clubId", "scope", "createdAt");
CREATE TABLE "ExecutiveMessage" (
  "id" TEXT NOT NULL,
  "clubId" TEXT NOT NULL,
  "senderId" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ExecutiveMessage_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "ExecutiveMessage_clubId_createdAt_idx" ON "ExecutiveMessage"("clubId", "createdAt");

ALTER TABLE "Membership" ADD CONSTRAINT "Membership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClubCommunityMembership" ADD CONSTRAINT "ClubCommunityMembership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClubCommunityMembership" ADD CONSTRAINT "ClubCommunityMembership_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClubExecutive" ADD CONSTRAINT "ClubExecutive_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClubExecutive" ADD CONSTRAINT "ClubExecutive_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClubExecutive" ADD CONSTRAINT "ClubExecutive_verifiedByUserId_fkey" FOREIGN KEY ("verifiedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "ClubPost" ADD CONSTRAINT "ClubPost_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ClubPost" ADD CONSTRAINT "ClubPost_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExecutiveMessage" ADD CONSTRAINT "ExecutiveMessage_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExecutiveMessage" ADD CONSTRAINT "ExecutiveMessage_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
