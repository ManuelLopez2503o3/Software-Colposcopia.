import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const clinics = await prisma.clinic.findMany({
        include: {
          image: true, 
        },
      });
      res.status(200).json(clinics);
    } catch (error) {
      console.error('Error al obtener las clínicas:', error);
      res.status(500).json({ error: 'Error al obtener las clínicas' });
    }
  } else if (req.method === 'POST') {
    try {
      const { clinica, direccion, responsable, cedula, contacto, horarioEntrada, horarioCierre, imageId } = req.body;

      if (!imageId) {
        return res.status(400).json({ error: 'El ID de la imagen es obligatorio.' });
      }

      const imageExists = await prisma.image.findUnique({
        where: { id: imageId },
      });

      if (!imageExists) {
        return res.status(400).json({ error: 'El ID de la imagen no es válido.' });
      }

      const newClinic = await prisma.clinic.create({
        data: {
          clinica,
          direccion,
          responsable,
          cedula,
          contacto,
          horarioEntrada,
          horarioCierre,
          imageId, 
        },
        include: {
          image: true, 
        },
      });

      res.status(201).json(newClinic);
    } catch (error) {
      console.error('Error al crear la clínica:', error);
      res.status(500).json({ error: 'Error al crear la clínica' });
    }
  } else if (req.method === 'PUT') {
    const { id } = req.query;
    const { clinica, direccion, responsable, cedula, contacto, horarioEntrada, horarioCierre, imageId } = req.body;

    try {
      const existingClinic = await prisma.clinic.findUnique({
        where: { id: Number(id) },
        include: { image: true },
      });

      if (!existingClinic) {
        return res.status(404).json({ error: 'Clínica no encontrada.' });
      }

      const updatedClinic = await prisma.clinic.update({
        where: { id: Number(id) },
        data: {
          clinica,
          direccion,
          responsable,
          cedula,
          contacto,
          horarioEntrada,
          horarioCierre,
          imageId: imageId || existingClinic.imageId,
        },
        include: {
          image: true,
        },
      });

      res.status(200).json(updatedClinic);
    } catch (error) {
      console.error('Error al actualizar la clínica:', error);
      res.status(500).json({ error: 'Error al actualizar la clínica' });
    }

  } 

 else if (req.method === 'DELETE') {
    const { id } = req.query;

    try {
      await prisma.clinic.delete({
        where: { id: Number(id) },
      });
      res.status(204).end();
    } catch (error) {
      console.error('Error al eliminar la clínica:', error);
      res.status(500).json({ error: 'Error al eliminar la clínica' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}