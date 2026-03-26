import { useState, useEffect } from "react";

const useClinicalAgenda = () => {
  const [events, setEvents] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    type: "",
    start: new Date(),
    end: new Date(),
    duration: 30,
    patientId: null,
  });
  const [patients, setPatients] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      const response = await fetch("/api/agenda");
      const data = await response.json();
      console.log("Eventos cargados:", data);
      setEvents(data);
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    const fetchPatients = async () => {
      const response = await fetch("/api/patient");
      const data = await response.json();
      console.log("Pacientes cargados:", data);
      setPatients(data);
    };

    fetchPatients();
  }, []);

  const closeModal = () => {
    setModalIsOpen(false);
    setNewEvent({
      type: "",
      start: new Date(),
      end: new Date(),
      duration: 30,
      patientId: null,
    });
    setErrorMessage("");
  };

  const handleSaveEvent = async () => {
    try {
      console.log("Datos del nuevo evento:", newEvent);

      if (!newEvent.type || !newEvent.start || !newEvent.patientId) {
        setErrorMessage("Todos los campos son obligatorios");
        console.error("Faltan campos obligatorios:", newEvent);
        return;
      }

      if (newEvent.id) {
        console.log("Editando evento:", newEvent);

        const response = await fetch(`/api/agenda/${newEvent.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newEvent),
        });

        if (response.ok) {
          const updatedEvent = await response.json();
          setEvents((prevEvents) =>
            prevEvents.map((event) =>
              event.id === updatedEvent.id ? updatedEvent : event
            )
          );
          closeModal();
        } else {
          console.error("Error al actualizar la cita");
        }
      } else {
        console.log("Creando nueva cita:", newEvent);

        const response = await fetch("/api/agenda", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newEvent),
        });

        if (response.ok) {
          const createdEvent = await response.json();
          console.log("Cita creada:", createdEvent);

          setEvents((prevEvents) => [...prevEvents, createdEvent]);
          closeModal();
        } else {
          console.error("Error al crear la cita");
          const errorText = await response.text();
          console.error("Error del servidor:", errorText);
        }
      }
    } catch (error) {
      console.error("Error al guardar la cita:", error);
      setErrorMessage("Error al guardar la cita: " + error.message);
    }
  };

  const deleteEvent = async (eventId) => {
    try {
      const response = await fetch(`/api/agenda?id=${eventId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Error al eliminar el evento");
      }

      setEvents((prevEvents) =>
        prevEvents.filter((event) => event.id !== eventId)
      );
    } catch (error) {
      console.error(error);
    }
  };

  return {
    events,
    modalIsOpen,
    newEvent,
    errorMessage,
    closeModal,
    handleSaveEvent,
    deleteEvent,
    setNewEvent,
    patients,
    setModalIsOpen,
    setEvents,
  };
};

export default useClinicalAgenda;
