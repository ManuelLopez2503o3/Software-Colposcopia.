/*
  Warnings:

  - Added the required column `duration` to the `Agenda` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Agenda" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "start" DATETIME NOT NULL,
    "end" DATETIME NOT NULL,
    "duration" INTEGER NOT NULL,
    "creatAt" DATETIME NOT NULL,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "Agenda_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Agenda" ("creatAt", "end", "id", "patientId", "start", "type") SELECT "creatAt", "end", "id", "patientId", "start", "type" FROM "Agenda";
DROP TABLE "Agenda";
ALTER TABLE "new_Agenda" RENAME TO "Agenda";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
