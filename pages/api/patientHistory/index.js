import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { method } = req;
  const { patientId } = req.query;

  console.log("Valor recibido de patientId en el backend:", patientId);

  if (method === 'GET') {
    if (!patientId || isNaN(patientId)) {
      console.error("Invalid patientId:", patientId);
      return res.status(400).json({ error: 'Invalid patientId' });
    }
    try {
      const patientHistory = await prisma.patientHistory.findFirst({
        where: {
          patientId: parseInt(patientId, 10),
        },
        include: {
          pregnancies: true,
        },
      });
      if (!patientHistory) {
        console.log("No se encontró el historial para este paciente.");
        return res.status(404).json({ error: 'No se encontró el historial para este paciente.' });
      }
      res.status(200).json(patientHistory);
    } catch (error) {
      console.error('Error fetching patient history:', error);
      res.status(500).json({ error: 'Error fetching patient history' });
    }
  } else if (method === 'POST') {
    const {
      patientId,
      menarca,
      ritmo,
      ivsa,
      parejas,
      g,
      p,
      a,
      c,
      mpf,
      fum,
      fpp,
      embarazoEctopico,
      cancerFamiliar,
      dispareunia,
      tratamientoHormonal,
      dismenorrea,
      enfermedades,
      medicamentos,
      adicciones,
      alergias,
      transfusiones,
      quirurgicos,
      grupoSanguineo,
      antecedentesNoPatologicos,
      antecedesntesFamOncologicos,
      pregnancies,
    } = req.body;

    if (!patientId || !menarca) {
      return res.status(400).json({ error: 'patientId y menarca son campos obligatorios.' });
    }

    try {
      const newPatientHistory = await prisma.patientHistory.create({
        data: {
          patientId: parseInt(patientId, 10),
          menarca,
          ritmo,
          ivsa,
          parejas,
          g,
          p,
          a,
          c,
          mpf,
          fum,
          fpp,
          embarazoEctopico,
          cancerFamiliar,
          dispareunia,
          tratamientoHormonal,
          dismenorrea,
          enfermedades,
          medicamentos,
          adicciones,
          alergias,
          transfusiones,
          quirurgicos,
          grupoSanguineo,
          antecedentesNoPatologicos,
          antecedesntesFamOncologicos,
          pregnancies: {
            create: pregnancies.map((pregnancy) => ({
              anoParto: pregnancy.anoParto,
              termino: pregnancy.termino,
              resolucion: pregnancy.resolucion,
              sexo: pregnancy.sexo,
              peso: pregnancy.peso,
              evolucion: pregnancy.evolucion,
              alimentacion: pregnancy.alimentacion,
              comentarios: pregnancy.comentarios,
            })),
          },
        },
      });

      res.status(201).json(newPatientHistory);
    } catch (error) {
      console.error('Error creating patient history:', error);
      res.status(500).json({ error: 'Error creating patient history' });
    }
  } else if (method === 'PUT') {
    const {
      id,
      patientId,
      menarca,
      ritmo,
      ivsa,
      parejas,
      g,
      p,
      a,
      c,
      mpf,
      fum,
      fpp,
      embarazoEctopico,
      cancerFamiliar,
      dispareunia,
      tratamientoHormonal,
      dismenorrea,
      enfermedades,
      medicamentos,
      adicciones,
      alergias,
      transfusiones,
      quirurgicos,
      grupoSanguineo,
      antecedentesNoPatologicos,
      antecedesntesFamOncologicos,
      pregnancies,
    } = req.body;

    if (!patientId) {
      return res.status(400).json({ error: 'patientId es un campo obligatorio.' });
    }

    try {
      const updatedPatientHistory = await prisma.patientHistory.update({
        where: { id: parseInt(id, 10) },
        data: {
          patientId: parseInt(patientId, 10),
          menarca,
          ritmo,
          ivsa,
          parejas,
          g,
          p,
          a,
          c,
          mpf,
          fum,
          fpp,
          embarazoEctopico,
          cancerFamiliar,
          dispareunia,
          tratamientoHormonal,
          dismenorrea,
          enfermedades,
          medicamentos,
          adicciones,
          alergias,
          transfusiones,
          quirurgicos,
          grupoSanguineo,
          antecedentesNoPatologicos,
          antecedesntesFamOncologicos,
          pregnancies: {
            upsert: pregnancies.map((pregnancy) => ({
              where: { id: pregnancy.id || 0 },
              create: {
                anoParto: pregnancy.anoParto,
                termino: pregnancy.termino,
                resolucion: pregnancy.resolucion,
                sexo: pregnancy.sexo,
                peso: pregnancy.peso,
                evolucion: pregnancy.evolucion,
                alimentacion: pregnancy.alimentacion,
                comentarios: pregnancy.comentarios,
              },
              update: {
                anoParto: pregnancy.anoParto,
                termino: pregnancy.termino,
                resolucion: pregnancy.resolucion,
                sexo: pregnancy.sexo,
                peso: pregnancy.peso,
                evolucion: pregnancy.evolucion,
                alimentacion: pregnancy.alimentacion,
                comentarios: pregnancy.comentarios,
              },
            })),
          },
        },
      });

      res.status(200).json(updatedPatientHistory);
    } catch (error) {
      console.error('Error updating patient history:', error);
      res.status(500).json({ error: 'Error updating patient history' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}