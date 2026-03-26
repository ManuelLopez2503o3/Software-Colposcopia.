import { useState, useEffect } from "react";
import moment from "moment";

const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [todayAppointments, setTodayAppointments] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsResponse = await fetch("/api/agenda");
        const events = await eventsResponse.json();

        const patientsResponse = await fetch("/api/patient");
        const patients = await patientsResponse.json();

        const now = moment();
        const today = moment().format("YYYY-MM-DD");

        // Recordatorio 20 minutos antes (Ordenado de manera Ascendente)
        const upcomingEvents = events
          .map((event) => {
            const patient = patients.find((p) => p.id === event.patientId);
            return {
              ...event,
              patientName: patient ? patient.nombre : "Desconocido",
              startTime: moment(event.start).format("HH:mm"),
              startMoment: moment(event.start), // Para ordenar
            };
          })
          .filter((event) => {
            const eventTime = moment(event.start);
            const diffMinutes = eventTime.diff(now, "minutes");
            return diffMinutes > 0 && diffMinutes <= 20;
          })
          .sort((a, b) => a.startMoment - b.startMoment);

        // Todas las citas del día actual (Ordenado de manera Ascendente)
        const todayEvents = events
          .map((event) => {
            const patient = patients.find((p) => p.id === event.patientId);
            return {
              ...event,
              patientName: patient ? patient.nombre : "Desconocido",
              startTime: moment(event.start).format("HH:mm"),
              startMoment: moment(event.start), // Para ordenar
            };
          })
          .filter((event) => moment(event.start).format("YYYY-MM-DD") === today)
          .sort((a, b) => a.startMoment - b.startMoment);

        setNotifications(upcomingEvents);
        setTodayAppointments(todayEvents);
      } catch (error) {
        console.error("Error al obtener eventos o pacientes:", error);
      }
    };

    fetchEvents();

    // Usa un intervalo para actualizar cada 5 segundos
    const interval = setInterval(fetchEvents, 5000);

    return () => clearInterval(interval);
  }, []);

  return { notifications, todayAppointments };
};

export default useNotifications;
