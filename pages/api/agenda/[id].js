
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === "PUT") {
    const { type, start, end, duration, patientId } = req.body;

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
    } else {
      res.status(400).json({ error: "ID is required to delete an event" });
    }
  } else {
    res.setHeader("Allow", ["PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
