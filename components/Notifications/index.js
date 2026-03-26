import React, { useState, useEffect } from "react";
import styled from "styled-components";
import moment from "moment";
import { Alert, AlertTitle } from "@mui/material";
import { Typography } from "@mui/material";
import { Button } from "@mui/material";


const NotificationContainer = styled.div`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: auto;
  max-width: 350px;
  z-index: 9999;
  padding: 10px;
`;

const NotificationBox = styled.div`
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  padding: 10px 15px;
  background-color: #e3f2fd;
  color: #0d47a1;
  display: inline-block;
`;

const NotificationTitle = styled.h4`
  font-weight: bold;
  font-size: 1em;
  margin-bottom: 5px;
  color: #0d47a1;
`;

const NotificationText = styled.p`
  font-size: 0.9em;
  line-height: 1.3em;
  white-space: normal;
  word-break: break-word;
  color: #0d47a1;
`;

const NotificationButton = styled.button`
  border-radius: 15px;
  padding: 3px 10px;
  font-size: 0.8em;
  background-color: #1976d2;
  color: white;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
  &:hover {
    background-color: #1565c0;
  }
`;

const Notifications = ({ notifications }) => {
  const [currentNotification, setCurrentNotification] = useState(null);
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    if (notifications.length > 0) {
      setQueue(notifications);
      setCurrentNotification(notifications[0]);
    }
  }, [notifications]);

  const handleClose = () => {
    const newQueue = queue.slice(1); // Quita la primera notificación
    setQueue(newQueue);
    setCurrentNotification(newQueue[0] || null);
  };

  if (!currentNotification) return null;

  // components/Notifications/index.js
return (
  <div
      style={{
          position: "fixed",
          top: "50%",               // Centrado vertical
          left: "50%",              // Centrado horizontal
          transform: "translate(-50%, -50%)", // Ajuste perfecto al centro
          width: "400px",           // Más grande
          maxWidth: "90%",          // Responsive en pantallas pequeñas
          backgroundColor: "white",
          boxShadow: "0px 6px 20px rgba(0,0,0,0.2)",
          borderRadius: "15px",
          zIndex: 9999,
          padding: "20px",
          textAlign: "center"
      }}
  >
      <Alert
          severity="info"
          sx={{
              borderRadius: "10px",
              boxShadow: "none",
              textAlign: "center",
              padding: "20px",
              backgroundColor: "#E3F2FD",
              color: "#0D47A1",
              display: "inline-block"
          }}
      >
          <AlertTitle
              sx={{
                  fontWeight: "bold",
                  fontSize: "1.2em",
                  marginBottom: "10px",
              }}
          >
              ¡Recordatorio de Cita!
          </AlertTitle>
          <Typography
              variant="body1"
              sx={{
                  fontSize: "1em",
                  lineHeight: "1.5em",
                  whiteSpace: "normal",
                  wordBreak: "break-word",
              }}
          >
              Tiene una cita con{" "}
              <strong>{currentNotification.patientName}</strong> a las{" "}
              <strong>{moment(currentNotification.start).format("HH:mm")}</strong>.
          </Typography>
          <div style={{ marginTop: "15px", textAlign: "center" }}>
              <Button
                  variant="contained"
                  color="primary"
                  onClick={handleClose}
                  sx={{
                      borderRadius: "20px",
                      padding: "8px 20px",
                      fontSize: "0.9em",
                      backgroundColor: "#1976D2",
                      "&:hover": {
                          backgroundColor: "#1565C0",
                      }
                  }}
              >
                  Aceptar
              </Button>
          </div>
      </Alert>
  </div>
);

};

export default Notifications;