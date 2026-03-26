import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'GET' && req.query.patientId) {
    const { patientId } = req.query;

    try {
      const relatedData = await Promise.all([
        prisma.patientHistory.findFirst({ where: { patientId: Number(patientId) } }),
        prisma.study.findFirst({ where: { patientId: Number(patientId) } }),
        prisma.agenda.findFirst({ where: { patientId: Number(patientId) } }),
      ]);

      res.status(200).json({ hasAssociations: relatedData.some(data => data !== null) });
    } catch (error) {
      console.error('Error checking associations:', error);
      res.status(500).json({ error: 'Error checking associations' });
    }
  } else if (req.method === 'GET') {
   
    try {
      const patients = await prisma.patient.findMany();
      res.status(200).json(patients);
    } catch (error) {
      console.error('Error fetching patients:', error);
      res.status(500).json({ error: 'Error fetching patients' });
    }
  } else if (req.method === 'POST') {
   
    const { nombre, sexo, contacto, fecha_nacimiento, informacion_adicional, Edad } = req.body;

    try {
      const newPatient = await prisma.patient.create({
        data: {
          nombre,
          sexo,
          contacto,
          fecha_nacimiento,
          informacion_adicional,
          Edad,
        },
      });

     
      const carpetaPaciente = path.join(process.cwd(), 'pacientes', `${newPatient.id}_${newPatient.nombre}`);
      fs.mkdirSync(carpetaPaciente, { recursive: true });

      res.status(201).json(newPatient);
    } catch (error) {
      console.error('Error creating patient or folder:', error);
      res.status(500).json({ error: 'Error creating patient' });
    }
  } else if (req.method === 'PUT') {
   
    const { id, nombre, sexo, contacto, fecha_nacimiento, informacion_adicional, Edad } = req.body;

    if (!id) {
      return res.status(400).json({ error: 'ID is required to update a patient' });
    }

    try {
      const updatedPatient = await prisma.patient.update({
        where: { id: Number(id) },
        data: {
          nombre,
          sexo,
          contacto,
          fecha_nacimiento,
          informacion_adicional,
          Edad,
        },
      });
      res.status(200).json(updatedPatient);
    } catch (error) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Patient not found' });
      } else {
        console.error('Error updating patient:', error);
        res.status(500).json({ error: 'Error updating patient' });
      }
    }
  } else if (req.method === 'DELETE') {
   
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ error: 'ID is required to delete a patient' });
    }

    try {
      const relatedData = await Promise.all([
        prisma.patientHistory.findFirst({ where: { patientId: Number(id) } }),
        prisma.study.findFirst({ where: { patientId: Number(id) } }),
        prisma.agenda.findFirst({ where: { patientId: Number(id) } }),
      ]);

      if (relatedData.some((data) => data)) {
        return res.status(400).json({ error: 'No se puede eliminar al paciente con historial, estudios o citas existentes' });
      }

      await prisma.patient.delete({
        where: { id: Number(id) },
      });
      res.status(204).end();
    } catch (error) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Patient not found' });
      } else {
        console.error('Error deleting patient:', error);
        res.status(500).json({ error: 'Error deleting patient' });
      }
    }
  } else {
  
    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
