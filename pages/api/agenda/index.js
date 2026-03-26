import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      await prisma.agenda.deleteMany({
        where: {
          end: {
            lt: new Date(),
          },
        },
      });

      const events = await prisma.agenda.findMany({
        include: {
          patient: true,
        },
      });
      res.status(200).json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ error: "Error fetching events" });
    }
  } else if (req.method === "POST") {
    const { type, start, end, duration, patientId } = req.body;

    if (!patientId) {
      return res.status(400).json({ error: "patientId is required" });
    }

    if (new Date(start) < new Date()) {
      return res.status(400).json({
        error: "No se pueden agendar citas en días pasados o Hr Pasadas.",
      });
    }

    try {
      const existingEvent = await prisma.agenda.findFirst({
        where: {
          OR: [
            {
              start: {
                lt: new Date(end),
              },
              end: {
                gt: new Date(start),
              },
            },
            {
              start: {
                equals: new Date(start),
              },
            },
            {
              end: {
                equals: new Date(end),
              },
            },
          ],
        },
      });

      if (existingEvent) {
        return res.status(400).json({ error: "La hora ya está ocupada." });
      }

      const newEvent = await prisma.agenda.create({
        data: {
          type,
          start: new Date(start),
          end: new Date(end),
          duration,
          patientId,
          creatAt: new Date(),
        },
      });
      res.status(201).json(newEvent);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(500).json({ error: "Error creating event" });
    }
  } else if (req.method === "PUT") {
    const { id, type, start, end, duration, patientId } = req.body;

    if (!id) {
      return res
        .status(400)
        .json({ error: "ID is required to update an event" });
    }

    try {
      const updatedEvent = await prisma.agenda.update({
        where: { id: Number(id) },
        data: {
          type,
          start: new Date(start),
          end: new Date(end),
          duration,
          patientId,
        },
      });
      res.status(200).json(updatedEvent);
    } catch (error) {
      if (error.code === "P2025") {
        res.status(404).json({ error: "Event not found" });
      } else {
        console.error("Error updating event:", error);
        res.status(500).json({ error: "Error updating event" });
      }
    }
  } else if (req.method === "DELETE") {
    const { id } = req.query;

    if (id) {
      try {
        await prisma.agenda.delete({
          where: { id: Number(id) },
        });
        res.status(204).end();
      } catch (error) {
        if (error.code === "P2025") {
          res.status(404).json({ error: "Event not found" });
        } else {
          console.error("Error deleting event:", error);
          res.status(500).json({ error: "Error deleting event" });
        }
      }
    } else if (req.query.action === "clearPastAppointments") {
      try {
        const deletedEvents = await prisma.agenda.deleteMany({
          where: {
            end: {
              lt: new Date(),
            },
          },
        });
        res.status(200).json({
          message: "Citas pasadas eliminadas",
          deletedCount: deletedEvents.count,
        });
      } catch (error) {
        console.error("Error deleting past events:", error);
        res.status(500).json({ error: "Error deleting past events" });
      }
    } else {
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } else {
    res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
