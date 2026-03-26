import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "GET") {
    const { id } = req.query;
    try {
      const studies = id
        ? await prisma.study.findMany({
            where: { patientId: parseInt(id) },
            include: { patient: true },
          })
        : await prisma.study.findMany({ include: { patient: true } });

      res.status(200).json(studies);
    } catch (error) {
      console.error("Error fetching studies:", error);
      res.status(500).json({ error: "Error fetching studies" });
    }
  } else if (req.method === "POST") {
    const { patientId } = req.body;

    const numericPatientId = parseInt(patientId);

    if (isNaN(numericPatientId)) {
      return res.status(400).json({ error: "Invalid patientId" });
    }

    try {
      const currentDate = new Date();
      const formattedDate = currentDate.toISOString().split('T')[0];

      const newStudy = await prisma.study.create({
        data: {
          patient: { connect: { id: numericPatientId } },
          fecha: formattedDate,
          vulva_vagina: null,
          colposcopia: null,
          cervix: null,
          zonaTransformacion: null,
          epitelioAcetoblanco: null,
          bordes: null,
          superficie: null,
          pruebaSchiller: null,
          observaciones: null,
          diagnosticoColposcopico: null,
          otras: null,
          planAccion: null,
          VisibilidadEscamoColumnar:null,
          EpitelioEscamosoOriginal: null,
          EpitelioComular: null,
          EpitelioEscamosoOriginalMetaplasico: null,
          PrincipiosGenerales: null,
          GradoUno: null,
          GradoDos: null,
          Hallazgos:null,
        },
      });

      res.status(201).json(newStudy);
    } catch (error) {
      console.error("Error creating study:", error);
      res.status(500).json({ error: error.message || "Error creating study" });
    }
  } else if (req.method === "PUT") {
    const {
      patientId,
      fecha,
      vulva_vagina,
      colposcopia,
      cervix,
      zonaTransformacion,
      epitelioAcetoblanco,
      bordes,
      superficie,
      pruebaSchiller,
      observaciones,
      diagnosticoColposcopico,
      otras,
      planAccion,
      VisibilidadEscamoColumnar,
      EpitelioEscamosoOriginal,
      EpitelioComular,
      EpitelioEscamosoOriginalMetaplasico,
      PrincipiosGenerales,
      GradoUno,
      GradoDos,
      Hallazgos,
    } = req.body;

    if (!patientId) {
      return res.status(400).json({ error: "patientId is required to update a study" });
    }

    const numericPatientId = parseInt(patientId);

    if (isNaN(numericPatientId)) {
      return res.status(400).json({ error: "Invalid patientId" });
    }

    const sanitizedData = {
      fecha: fecha || null,
      vulva_vagina: vulva_vagina || null,
      colposcopia: colposcopia || null,
      cervix: cervix || null,
      zonaTransformacion: zonaTransformacion || null,
      epitelioAcetoblanco: epitelioAcetoblanco || null,
      bordes: bordes || null,
      superficie: superficie || null,
      pruebaSchiller: pruebaSchiller || null,
      observaciones: observaciones || null,
      diagnosticoColposcopico: diagnosticoColposcopico || null,
      otras: otras || null,
      planAccion: planAccion || null,
      VisibilidadEscamoColumnar:VisibilidadEscamoColumnar||null ,
      EpitelioEscamosoOriginal:EpitelioEscamosoOriginal||null ,
      EpitelioComular:EpitelioComular||null ,
      EpitelioEscamosoOriginalMetaplasico:EpitelioEscamosoOriginalMetaplasico||null ,
      PrincipiosGenerales:PrincipiosGenerales||null ,
      GradoUno:GradoUno||null ,
      GradoDos:GradoDos||null ,
      Hallazgos:Hallazgos||null ,
    };

    try {

      const latestStudy = await prisma.study.findFirst({
        orderBy: {
          id: 'desc', 
        },
      });

      if (!latestStudy) {
        return res.status(404).json({ error: "No study found for this patient" });
      }

      const updatedStudy = await prisma.study.update({
        where: { id: latestStudy.id },
        data: sanitizedData,
      });

      res.status(200).json(updatedStudy);
    } catch (error) {
      console.error("Error updating study:", error);
      res.status(500).json({ error: error.message || "Error updating study" });
    }
  } else if (req.method === "DELETE") {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ error: "ID is required to delete a study" });
    }

    const numericId = parseInt(id);

    if (isNaN(numericId)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    try {
      await prisma.study.delete({
        where: { id: numericId },
      });
      res.status(204).end();
    } catch (error) {
      if (error.code === "P2025") {
        res.status(404).json({ error: "Study not found" });
      } else {
        console.error("Error deleting study:", error);
        res.status(500).json({ error: error.message || "Error deleting study" });
      }
    }
  } else {
    res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
