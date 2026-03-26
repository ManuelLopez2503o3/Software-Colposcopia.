import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const prisma = new PrismaClient();

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = path.join(process.cwd(), 'public/img/logo');
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  }),
});

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  const { method } = req;
  const { id } = req.query;

  if (method === 'GET') {
    try {
      const image = await prisma.image.findUnique({
        where: { id: Number(id) },
      });

      if (!image) {
        return res.status(404).json({ error: 'Imagen no encontrada' });
      }

      res.status(200).json(image);
    } catch (error) {
      console.error('Error al obtener la imagen:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  } else if (method === 'POST') {
    try {
      await new Promise((resolve, reject) => {
        upload.single('file')(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });

      if (!req.file) {
        return res.status(400).json({ error: 'No se ha subido ninguna imagen.' });
      }

      const filePath = `/img/logo/${req.file.filename}`;

      const newImage = await prisma.image.create({
        data: {
          filePath: filePath,
          isLogo: true,
        },
      });

      res.status(201).json(newImage);
    } catch (error) {
      console.error('Error al subir la imagen:', error);
      res.status(500).json({ error: 'Error al subir la imagen' });
    }
  } else if (method === 'PUT') {
    try {
      await new Promise((resolve, reject) => {
        upload.single('file')(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });

      if (!req.file) {
        return res.status(400).json({ error: 'No se ha subido ninguna imagen.' });
      }

      const filePath = `/img/logo/${req.file.filename}`;
      const { id } = req.query;

      const updatedImage = await prisma.image.update({
        where: { id: Number(id) },
        data: {
          filePath: filePath,
        },
      });

      res.status(200).json(updatedImage);
    } catch (error) {
      console.error('Error al actualizar la imagen:', error);
      res.status(500).json({ error: 'Error al actualizar la imagen' });
    }
  } else {
    res.setHeader('Allow', ['GET','POST', 'PUT']);
    res.status(405).end(`Método ${method} no permitido`);
  }
}
