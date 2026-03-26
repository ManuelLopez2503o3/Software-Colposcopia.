import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { pdfData, studyId } = req.body;

      if (!pdfData || !studyId) {
        return res.status(400).json({ error: "Faltan datos necesarios" });
      }

      const fileName = `study_${studyId}_${Date.now()}.pdf`;
      const filePath = path.join(process.cwd(), "public", "pdfs", fileName);

      console.log("Archivo PDF generado:", fileName);
      console.log("Ruta del archivo:", filePath);

      const dirPath = path.join(process.cwd(), "public", "pdfs");
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log("Carpeta 'pdfs' creada.");
      }

      const buffer = Buffer.from(pdfData.split(",")[1], "base64");

      fs.writeFileSync(filePath, buffer);

      console.log("Archivo PDF guardado exitosamente.");

      await prisma.study.update({
        where: { id: studyId },
        data: { pdfPath: `/pdfs/${fileName}` },
      });

      res.status(200).json({ message: "PDF guardado exitosamente", filePath: `/pdfs/${fileName}` });
    } catch (error) {
      console.error("Error al guardar el PDF:", error);
      res.status(500).json({ error: "Error al guardar el PDF" });
    }
  } else {
    res.status(405).json({ error: "Método no permitido" });
  }
}
