import { CiMedicalClipboard } from "react-icons/ci";
import React, { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import moment from "moment";
import { FaRegTrashAlt } from "react-icons/fa";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import "moment/locale/es";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Autocomplete,
} from "@mui/material";
import useClinicalAgenda from "./hooks/useAgenda";
import {
  dialogTitleStyle,
  DialogContentStyle,
  TextFieldStyle,
  customDivStyle,
  flexCenterStyle,
  trashIconStyle,
  customDivContainerStyle,
  flexZIndexStyle,
  sidebarStyle,
  headingStyle,
  listStyle,
  listItemStyle,
  cardStyle,
  trashIconStyle2,
  CiMedicalClipboardStyle,
  calendarStyle,
  calendar,
  errorMessageStyle,
  calendarStyles,
} from "./styled";
moment.locale("es");
function ClinicalAgenda() {
  const localizer = momentLocalizer(moment);
  const {
    events,
    modalIsOpen,
    newEvent,
    errorMessage,
    closeModal,
    setNewEvent,
    patients,
    deleteEvent,
    setModalIsOpen,
    setEvents,
  } = useClinicalAgenda();
  const [eventToDelete, setEventToDelete] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const messages = React.useMemo(
    () => ({
      allDay: "Todo el día",
      previous: "Anterior",
      next: "Siguiente",
      today: "Hoy",
      month: "Mes",
      week: "Semana",
      day: "Día",
      agenda: "Agenda",
      date: "Fecha",
      time: "Hora",
      event: "Evento",
    }),
    []
  );
  const components = React.useMemo(
    () => ({
      event: (props) => (
        <div style={customDivStyle}>
          <div style={flexCenterStyle}>
            <CiMedicalClipboard style={CiMedicalClipboardStyle} />
            {props.event.type}
          </div>
          <BorderColorIcon
            style={{ cursor: "pointer", marginRight: "10px", color: "#4caf50" }}
            onClick={() => handleEditEvent(props.event)}
          />
          <FaRegTrashAlt
            style={trashIconStyle}
            onClick={() => handleDeleteEvent(props.event.id)}
          />
        </div>
      ),
    }),
    []
  );

  const handleEditEvent = (event) => {
    setNewEvent(event);
    setModalIsOpen(true);
  };

  const handleSaveEvent = async () => {
    if (newEvent.id) {
      // Es una edición, realiza un PUT
      try {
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
      } catch (error) {
        console.error("Error en la solicitud de actualización:", error);
      }
    } else {
      // Es una cita nueva, realiza un POST
      try {
        const response = await fetch("/api/agenda", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newEvent),
        });

        if (response.ok) {
          const createdEvent = await response.json();
          setEvents((prevEvents) => [...prevEvents, createdEvent]);
          closeModal();
        } else {
          console.error("Error al crear la cita");
        }
      } catch (error) {
        console.error("Error en la solicitud de creación:", error);
      }
    }
  };

  const handleSelectSlot = ({ start }) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return;
    }

    setNewEvent({
      ...newEvent,
      start: moment(start).toDate(),
      end: moment(start).add(30, "minutes").toDate(),
    });
    setModalIsOpen(true);
  };

  const handleDeleteEvent = (eventId) => {
    setEventToDelete(eventId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    await deleteEvent(eventToDelete);
    setEvents((prevEvents) =>
      prevEvents.filter((event) => event.id !== eventToDelete)
    );
    setDeleteDialogOpen(false);
  };

  const formatDateTime = (date) => moment(date).format("YYYY-MM-DDTHH:mm");

  useEffect(() => {
    const fetchEvents = async () => {
      const response = await fetch("/api/agenda");
      const data = await response.json();
      setEvents(data);
    };

    fetchEvents();
  }, [setEvents]);

  return (
    <div style={customDivContainerStyle}>
      <div style={flexZIndexStyle}>
        <style>{`.rbc-today { background-color:rgb(166, 218, 228); } .rbc-event { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .rbc-time-slot { min-height: 50px; }`}</style>
        <div style={sidebarStyle}>
          <h2 style={headingStyle}>Listado de Citas</h2>
          {events.length > 0 ? (
            <ul style={listStyle}>
              {[...events]
                .sort((a, b) => new Date(a.start) - new Date(b.start))
                .map((event) => {
                  const patient = patients.find(
                    (p) => p.id === event.patientId
                  );
                  return (
                    <li key={event.id} style={listItemStyle}>
                      <div style={cardStyle}>
                        <div>
                          <strong>Fecha:</strong>{" "}
                          {moment(event.start).format("DD/MM/YYYY HH:mm")}
                        </div>
                        <div>
                          <strong>Paciente:</strong>{" "}
                          {patient ? patient.nombre : "Desconocido"}
                        </div>
                        <div>
                          <strong>Tipo de Cita:</strong> {event.type}
                        </div>
                        <BorderColorIcon
                          style={{
                            cursor: "pointer",
                            marginRight: "10px",
                            color: "#4caf50", // Conservando el color verde que te gusta
                          }}
                          onClick={() => handleEditEvent(event)} // ✅ Usa event, no props.event
                        />
                        <FaRegTrashAlt
                          style={trashIconStyle2}
                          onClick={() => handleDeleteEvent(event.id)}
                        />
                      </div>
                    </li>
                  );
                })}
            </ul>
          ) : (
            <p>No hay citas programadas.</p>
          )}
        </div>
        <div style={calendarStyle}>
          <Calendar
            messages={messages}
            localizer={localizer}
            events={events.map((event) => ({
              ...event,
              start: new Date(event.start),
              end: new Date(event.end),
            }))}
            toolbar={true}
            selectable
            defaultView="month"
            onSelectSlot={handleSelectSlot}
            components={components}
            formats={{
              dayHeaderFormat: (date) => moment(date).format("DD/MM/YYYY"),
            }}
            style={calendar}
          />
          <Dialog
            open={modalIsOpen}
            onClose={closeModal}
            maxWidth="sm"
            fullWidth
          >
            <DialogTitle sx={dialogTitleStyle}>
              {newEvent.id ? "Editar Cita" : "Agenda Nueva Cita"}
            </DialogTitle>
            <br />
            <DialogContent sx={DialogContentStyle}>
              {errorMessage && <p style={errorMessageStyle}>{errorMessage}</p>}
              <form>
                <TextField
                  label="Tipo de Cita"
                  fullWidth
                  value={newEvent.type}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, type: e.target.value })
                  }
                  InputLabelProps={{ shrink: true }}
                  sx={TextFieldStyle}
                />
                <TextField
                  label="Cita inicial"
                  type="datetime-local"
                  fullWidth
                  value={formatDateTime(newEvent.start)}
                  onChange={(e) => {
                    const start = new Date(e.target.value);
                    const durationInMinutes = newEvent.duration || 30;
                    const end = new Date(
                      start.getTime() + durationInMinutes * 60000
                    );
                    setNewEvent({
                      ...newEvent,
                      start: start,
                      end: end,
                    });
                  }}
                  InputLabelProps={{ shrink: true }}
                  sx={TextFieldStyle}
                />
                <TextField
                  label="Duración de la Cita"
                  select
                  fullWidth
                  value={newEvent.duration || 30}
                  onChange={(e) => {
                    const duration = parseInt(e.target.value, 10);
                    const start = newEvent.start;
                    const end = new Date(start.getTime() + duration * 60000);
                    setNewEvent({
                      ...newEvent,
                      duration: duration,
                      end: end,
                    });
                  }}
                  InputLabelProps={{ shrink: true }}
                  sx={TextFieldStyle}
                >
                  {[30, 60, 90, 120].map((duration) => (
                    <MenuItem key={duration} value={duration}>
                      {duration} minutos
                    </MenuItem>
                  ))}
                </TextField>
                <Autocomplete
                  options={
                    newEvent.patientName && newEvent.patientName.length > 0
                      ? patients.filter((patient) =>
                          patient.nombre
                            .toLowerCase()
                            .includes(newEvent.patientName.toLowerCase())
                        )
                      : []
                  }
                  getOptionLabel={(option) => option.nombre}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Paciente"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      onChange={(e) =>
                        setNewEvent({
                          ...newEvent,
                          patientName: e.target.value,
                        })
                      }
                      InputProps={{
                        ...params.InputProps,
                        endAdornment: <>{params.InputProps.endAdornment}</>,
                      }}
                    />
                  )}
                  onChange={(event, value) => {
                    setNewEvent({
                      ...newEvent,
                      patientId: value ? value.id : null,
                      patientName: value ? value.nombre : "",
                    });
                  }}
                  value={
                    patients.find(
                      (patient) => patient.id === newEvent.patientId
                    ) || null
                  }
                  noOptionsText="No hay resultados"
                />
              </form>
            </DialogContent>
            <DialogActions>
              <Button onClick={closeModal} color="secondary">
                Cancelar
              </Button>
              <Button onClick={handleSaveEvent} color="primary">
                Guardar
              </Button>
            </DialogActions>
          </Dialog>

          <Dialog
            open={deleteDialogOpen}
            onClose={() => setDeleteDialogOpen(false)}
          >
            <DialogTitle>Eliminar Cita</DialogTitle>
            <DialogContent>
              <p>¿Estás seguro de que deseas eliminar esta cita?</p>
            </DialogContent>
            <DialogActions>
              <Button
                onClick={() => setDeleteDialogOpen(false)}
                color="primary"
              >
                Cancelar
              </Button>
              <Button onClick={confirmDelete} color="secondary">
                Eliminar
              </Button>
            </DialogActions>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
export default ClinicalAgenda;
