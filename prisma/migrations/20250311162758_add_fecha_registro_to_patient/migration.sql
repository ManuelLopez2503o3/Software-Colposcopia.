-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Patient" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "sexo" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,
    "fecha_nacimiento" TEXT NOT NULL,
    "Edad" TEXT NOT NULL,
    "informacion_adicional" TEXT,
    "fecha_registro" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Patient" ("Edad", "contacto", "fecha_nacimiento", "id", "informacion_adicional", "nombre", "sexo") SELECT "Edad", "contacto", "fecha_nacimiento", "id", "informacion_adicional", "nombre", "sexo" FROM "Patient";
DROP TABLE "Patient";
ALTER TABLE "new_Patient" RENAME TO "Patient";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
