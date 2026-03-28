-- CreateTable
CREATE TABLE "Collection" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "title" TEXT NOT NULL,
    "emotionType" TEXT NOT NULL,
    "curatorNote" TEXT NOT NULL,
    "catalogId" TEXT NOT NULL,
    "closingLine" TEXT NOT NULL,
    "originalText" TEXT,
    "saveMode" TEXT NOT NULL DEFAULT 'summary_only',
    "exportedCount" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "color" TEXT NOT NULL DEFAULT '#666666'
);

-- CreateTable
CREATE TABLE "CollectionTag" (
    "collectionId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,

    PRIMARY KEY ("collectionId", "tagId"),
    CONSTRAINT "CollectionTag_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CollectionTag_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Settings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "apiKey" TEXT,
    "baseUrl" TEXT NOT NULL DEFAULT 'https://api.openai.com/v1',
    "modelName" TEXT NOT NULL DEFAULT 'gpt-4o-mini',
    "saveOriginalByDefault" BOOLEAN NOT NULL DEFAULT false,
    "defaultExportFormat" TEXT NOT NULL DEFAULT 'png',
    "museumName" TEXT NOT NULL DEFAULT '第七封信',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ExportLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "collectionId" TEXT NOT NULL,
    "format" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Moment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "content" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "emotion" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "Collection_catalogId_key" ON "Collection"("catalogId");

-- CreateIndex
CREATE INDEX "Collection_createdAt_idx" ON "Collection"("createdAt");

-- CreateIndex
CREATE INDEX "Collection_emotionType_idx" ON "Collection"("emotionType");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_name_key" ON "Tag"("name");

-- CreateIndex
CREATE INDEX "ExportLog_collectionId_idx" ON "ExportLog"("collectionId");
