/*
  Warnings:

  - You are about to drop the column `name` on the `Product` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nameEn" TEXT NOT NULL,
    "nameTr" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "descriptionTr" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "category" TEXT NOT NULL,
    "stock" INTEGER NOT NULL,
    "images" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "colors" TEXT,
    "material" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Product" ("category", "colors", "createdAt", "descriptionEn", "descriptionTr", "id", "images", "material", "nameEn", "nameTr", "price", "slug", "stock", "updatedAt") SELECT "category", "colors", "createdAt", "descriptionEn", "descriptionTr", "id", "images", "material", "nameEn", "nameTr", "price", "slug", "stock", "updatedAt" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
