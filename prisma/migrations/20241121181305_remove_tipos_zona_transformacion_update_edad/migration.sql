/*
  Warnings:

  - You are about to drop the column `TiposZonaTransformacion` on the `Study` table. All the data in the column will be lost.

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
    "Edad" TEXT NOT NULL,
    "informacion_adicional" TEXT
);
INSERT INTO "new_Patient" ("Edad", "contacto", "fecha_nacimiento", "id", "informacion_adicional", "nombre", "sexo") SELECT "Edad", "contacto", "fecha_nacimiento", "id", "informacion_adicional", "nombre", "sexo" FROM "Patient";
DROP TABLE "Patient";
ALTER TABLE "new_Patient" RENAME TO "Patient";
CREATE TABLE "new_Study" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "patientId" INTEGER NOT NULL,
    "fecha" TEXT NOT NULL,
    "vulva_vagina" TEXT,
    "colposcopia" TEXT,
    "cervix" TEXT,
    "zonaTransformacion" TEXT,
    "epitelioAcetoblanco" TEXT,
    "bordes" TEXT,
    "superficie" TEXT,
    "pruebaSchiller" TEXT,
    "observaciones" TEXT,
    "diagnosticoColposcopico" TEXT,
    "otras" TEXT,
    "planAccion" TEXT,
    "imagenes" TEXT,
    "pdfPath" TEXT,
    "VisibilidadEscamoColumnar" TEXT,
    "EpitelioEscamosoOriginal" TEXT,
    "EpitelioComular" TEXT,
    "EpitelioEscamosoOriginalMetaplasico" TEXT,
    "PrincipiosGenerales" TEXT,
    "GradoUno" TEXT,
    "GradoDos" TEXT,
    "Hallazgos" TEXT,
    CONSTRAINT "Study_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Study" ("EpitelioComular", "EpitelioEscamosoOriginal", "EpitelioEscamosoOriginalMetaplasico", "GradoDos", "GradoUno", "Hallazgos", "PrincipiosGenerales", "VisibilidadEscamoColumnar", "bordes", "cervix", "colposcopia", "diagnosticoColposcopico", "epitelioAcetoblanco", "fecha", "id", "imagenes", "observaciones", "otras", "patientId", "pdfPath", "planAccion", "pruebaSchiller", "superficie", "vulva_vagina", "zonaTransformacion") SELECT "EpitelioComular", "EpitelioEscamosoOriginal", "EpitelioEscamosoOriginalMetaplasico", "GradoDos", "GradoUno", "Hallazgos", "PrincipiosGenerales", "VisibilidadEscamoColumnar", "bordes", "cervix", "colposcopia", "diagnosticoColposcopico", "epitelioAcetoblanco", "fecha", "id", "imagenes", "observaciones", "otras", "patientId", "pdfPath", "planAccion", "pruebaSchiller", "superficie", "vulva_vagina", "zonaTransformacion" FROM "Study";
DROP TABLE "Study";
ALTER TABLE "new_Study" RENAME TO "Study";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
