import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
    if (req.method === 'GET') {
        try {
            const pregnacies = await prisma.pregnancies.findMany({
                select: {
                    id: true,
                    anoParto: true,
                    termino: true,
                    resolucion: true,
                    sexo: true,
                    peso: true,
                    evolucion: true,
                    alimentacion: true,
                    comentarios: true,
                    patientHistoryId: true,
                },
            });
            res.status(200).json(pregnacies);
        } catch (error) {
            res.status(500).json({ error: 'Error fetching Pregnacy' });
        }
    } else if (req.method === 'POST') {
        const {
            anoParto,
            termino,
            resolucion,
            sexo,
            peso,
            evolucion,
            alimentacion,
            comentarios,
        } = req.body;

        try {
            const newPregnacy = await prisma.pregnancies.create({
                data: {
                    anoParto,
                    termino,
                    resolucion,
                    sexo,
                    peso,
                    evolucion,
                    alimentacion,
                    comentarios,
                }
            });

            res.status(201).json(newPregnacy);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error creating Pregnacy' });
        }
    } else {
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}