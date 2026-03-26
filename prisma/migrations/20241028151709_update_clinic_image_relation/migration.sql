-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Clinic" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "clinica" TEXT,
    "direccion" TEXT,
    "responsable" TEXT,
    "cedula" TEXT,
    "imageId" INTEGER,
    CONSTRAINT "Clinic_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "Image" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Clinic" ("cedula", "clinica", "direccion", "id", "responsable") SELECT "cedula", "clinica", "direccion", "id", "responsable" FROM "Clinic";
DROP TABLE "Clinic";
ALTER TABLE "new_Clinic" RENAME TO "Clinic";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
