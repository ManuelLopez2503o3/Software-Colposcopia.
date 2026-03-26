import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
let savedStudyInfo = null;

const formatDate = (date) => {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  return new Intl.DateTimeFormat('en-CA', options).format(date).replace(/\//g, '-');
};

const createPatientFolder = (patientId, nombre) => {
  const folderName = `${patientId}_${nombre}`; 
  const folderPath = path.join(process.cwd(), 'pacientes', folderName);

  try {
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
  } catch (error) {
    console.error('Error creando la carpeta del paciente:', error);
  }

  return folderPath;
};

const createDateFolder = (patientFolder, studyDate) => {
  const dateFolderName = formatDate(studyDate);
  const dateFolderPath = path.join(patientFolder, dateFolderName);

  try {
    if (!fs.existsSync(dateFolderPath)) {
      fs.mkdirSync(dateFolderPath, { recursive: true });
    }
  } catch (error) {
    console.error('Error creando la carpeta de fecha:', error);
  }

  return dateFolderPath;
};

const savePhotos = async (patientId, patientName, photos, studyDate) => {
  const patientFolder = createPatientFolder(patientId, patientName);
  const dateFolder = createDateFolder(patientFolder, studyDate);

  const promises = photos.map(async (photo, index) => {
    const filePath = path.join(dateFolder, `Photo_${index + 1}.jpg`);
    const base64Data = photo.imageData.replace(/^data:image\/jpeg;base64,/, "");

    try {
      await fs.promises.writeFile(filePath, base64Data, 'base64');
      console.log(`Guardada ${filePath}`);
    } catch (error) {
      console.error(`Error guardando la foto ${index + 1}:`, error);
    }
  });

  await Promise.all(promises);
  console.log('Fotos guardadas en:', dateFolder);

  return {
    idPatient: patientId,
    fecha: formatDate(studyDate),
    imagesPath: dateFolder
  };
};

const updateStudyInfo = async (studyId, studyDate, imagesPath) => {
  try {
    const idAsInt = parseInt(studyId, 10);
    
    const updatedStudy = await prisma.study.update({
      where: { id: idAsInt },
      data: {
        fecha: studyDate,
        imagenes: imagesPath,
      },
    });

    console.log(`Información del estudio actualizada:`, updatedStudy);
    return true;
  } catch (error) {
    console.error('Error al actualizar la información del estudio:', error);
    throw new Error('No se pudo actualizar la información del estudio');
  }
};

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { photos, patientId, patientName, studyDate } = req.body;

    try {
      savedStudyInfo = await savePhotos(patientId, patientName, photos, studyDate);
      res.status(200).json({ message: 'Fotos guardadas correctamente.', savedInfo: savedStudyInfo });
    } catch (error) {
      console.error('Error al guardar las fotos:', error);
      res.status(500).json({ message: 'Error al guardar las fotos.' });
    }
  } else if (req.method === 'PUT') {
    const { fecha, imagesPath } = req.body;

    if (!fecha || !imagesPath) {
      if (savedStudyInfo) {
        return res.status(400).json({
          message: 'Datos incompletos para actualizar. Usando datos guardados.',
          studyId: savedStudyInfo.idPatient,
          fecha: savedStudyInfo.fecha,
          imagesPath: savedStudyInfo.imagesPath,
        });
      } else {
        console.error('Datos incompletos para actualizar:', { fecha, imagesPath });
        return res.status(400).json({ message: 'Datos incompletos para actualizar.' });
      }
    }

    try {
      const latestStudy = await prisma.study.findFirst({
        orderBy: {
          id: 'desc',
        },
      });
      if (!latestStudy) {
        return res.status(404).json({ message: 'No se encontró ningún estudio para actualizar.' });
      }

      console.log('Último estudio encontrado:', latestStudy);

      const updatedStudy = await prisma.study.update({
        where: { id: latestStudy.id },
        data: {
          fecha: fecha,
          imagenes: imagesPath,
        },
      });

      console.log('Información del estudio actualizada:', updatedStudy);
      res.status(200).json({ message: 'Información del estudio actualizada correctamente.' });
    } catch (error) {
      console.error('Error al verificar o actualizar el estudio:', error);
      res.status(500).json({ message: 'Error al actualizar la información del estudio.' });
    }
  } else if (req.method === 'GET') {
    if (savedStudyInfo) {
      res.status(200).json({ message: 'Información del último estudio guardado.', savedStudyInfo });
    } else {
      res.status(404).json({ message: 'No hay información de estudio guardada.' });
    }
  } else {
    res.setHeader('Allow', ['POST', 'PUT', 'GET']);
    res.status(405).end(`Método ${req.method} no permitido`);
  }
}

