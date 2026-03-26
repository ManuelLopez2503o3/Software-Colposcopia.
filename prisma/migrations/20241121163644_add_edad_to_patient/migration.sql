/*
  Warnings:

  - Added the required column `Edad` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Patient" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "sexo" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,
    "fecha_nacimiento" TEXT NOT NULL,
    "Edad" INTEGER NOT NULL,
    "informacion_adicional" TEXT
);
INSERT INTO "new_Patient" ("contacto", "fecha_nacimiento", "id", "informacion_adicional", "nombre", "sexo") SELECT "contacto", "fecha_nacimiento", "id", "informacion_adicional", "nombre", "sexo" FROM "Patient";
DROP TABLE "Patient";
ALTER TABLE "new_Patient" RENAME TO "Patient";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
