import React, { useState, useEffect } from "react";
import { usePatientHistory } from "../Clinical History/hooks/usePatientHistory";
import { useRouter } from "next/router";
import {
  Typography,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  Box,
  DialogContent,
  Dialog,
  DialogTitle,
  Card,
  CardContent,
} from "@mui/material";
import Link from "next/link";
import { ButtonAdd, ButtonUpdate } from "../../utils/GlobalStyle";
import { createPatients } from "../NewPatients/hooks/createPatients";
import { useStudies } from "../Study/hooks/useStudies";
import useClinicalAgenda from "../agendaClinic/hooks/useAgenda";
import {
  GridStyle,
  gridItemSX,
  gridItemStyle,
  PaperStyle,
  TypographyH4Style,
  GridItemStyleSX,
  DialogTittleStyle,
  DialogContentStyle,
  CardStyle,
  paperStyleLarge,
  typographyStyleWithMarginTop,
  typographyH5Style,
} from "./styled";

export default function PatientProfile() {
  const router = useRouter();
  const { id: patientId } = router.query;
  const {
    patients,
    loading: loadingPatients,
    fetchPatients,
  } = createPatients();
  const [openModal, setOpenModal] = useState(false);
  const [openAppointmentsModal, setOpenAppointmentsModal] = useState(false);
  const { events } = useClinicalAgenda();
  const { studies, fetchStudies } = useStudies();
  const { patientHistory, loading, fetchPatientHistoryById } =
    usePatientHistory();

  const handleOpenAppointmentsModal = () => {
    setOpenAppointmentsModal(true);
  };

  const handleCloseAppointmentsModal = () => {
    setOpenAppointmentsModal(false);
  };

  useEffect(() => {
    if (patientId) {
        console.log("Patient ID enviado a fetchPatientHistoryById:", patientId);
        fetchPatientHistoryById(patientId).catch(error => {
            console.error("Error al obtener el historial del paciente:", error);
        });
    }
}, [patientId]);


  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    console.log("Ejecutando fetchStudies()");
    fetchStudies();
  }, []);

  const patient = patients.find((p) => p.id === Number(patientId));
  const patientStudies = patientId
    ? studies.filter((study) => study.patientId === Number(patientId))
    : [];
  const sortedPatientStudies = patientStudies.sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  );
  const uniqueStudies = [
    ...new Map(sortedPatientStudies.map((study) => [study.id, study])).values(),
  ];
  const patientEvents = events.filter(
    (event) => event.patientId === Number(patientId)
  );

  if (loading || loadingPatients) return <p>Cargando datos...</p>;

  return (
    <Grid container spacing={3} style={GridStyle}>
      <Grid item {...gridItemSX}>
        <Grid container direction="column" spacing={3}>
          <Grid item style={gridItemStyle}>
            <Paper style={PaperStyle}>
              <Typography
                variant="h4"
                gutterBottom
                align="center"
                style={TypographyH4Style}
              >
                Perfil del Paciente
              </Typography>
              <Typography variant="body1">
                <strong>Nombre:</strong> {patient?.nombre || "No disponible"}
              </Typography>
              <Typography variant="body1">
                <strong>Sexo:</strong> {patient?.sexo || "No disponible"}
              </Typography>
              <Typography variant="body1">
                <strong>Contacto:</strong>{" "}
                {patient?.contacto || "No disponible"}
              </Typography>
              <Typography variant="body1">
                <strong>Fecha de Nacimiento:</strong>{" "}
                {patient?.fecha_nacimiento || "No disponible"}
              </Typography>
              <Typography variant="body1">
                <strong>Informacion Adicional:</strong>{" "}
                {patient?.informacion_adicional || "No disponible"}
              </Typography>
            </Paper>
          </Grid>
          <Grid item style={gridItemStyle}>
            <Paper style={PaperStyle}>
              <Typography
                variant="h4"
                gutterBottom
                align="center"
                style={TypographyH4Style}
              >
                Estudios Realizados
              </Typography>
              {sortedPatientStudies.length > 0 ? (
                sortedPatientStudies.map((study) => (
                  <Card key={study.id} style={CardStyle}>
                    <CardContent>
                      <Typography variant="h6">Fecha: {study.fecha}</Typography>
                      <Typography variant="body1">
                        <strong>Vulva/Vagina:</strong> {study.vulva_vagina}
                        <br />
                        <strong>Colposcopia:</strong> {study.colposcopia}
                        <br />
                        <strong>Observaciones:</strong> {study.observaciones}
                        <br />
                        <strong>Diagnóstico Colposcópico:</strong>{" "}
                        {study.diagnosticoColposcopico}
                        <br />
                        <strong>Otras:</strong> {study.otras}
                        <br />
                        <strong>Plan de Acción:</strong> {study.planAccion}
                      </Typography>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Typography variant="body1">
                  Sin estudios realizados.
                </Typography>
              )}
            </Paper>
          </Grid>

          <Grid item style={gridItemStyle}>
            <Paper style={PaperStyle}>
              <Typography
                variant="h4"
                gutterBottom
                align="center"
                style={TypographyH4Style}
              >
                Citas
              </Typography>
              {patientEvents.length > 0 ? (
                patientEvents.map((event) => (
                  <Card key={event.id} style={CardStyle}>
                    <CardContent>
                      <Typography variant="h6">Tipo: {event.type}</Typography>
                      <Typography variant="body1">
                        <strong>Inicio:</strong>{" "}
                        {new Date(event.start).toLocaleString()}
                        <br />
                        <strong>Fin:</strong>{" "}
                        {new Date(event.end).toLocaleString()}
                      </Typography>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Typography variant="body1">
                  Este paciente aún no tiene una cita.
                </Typography>
              )}
            </Paper>
          </Grid>
          <Grid item {...GridItemStyleSX}>
            <Dialog
              open={openAppointmentsModal}
              onClose={handleCloseAppointmentsModal}
              fullWidth
              maxWidth="md"
            >
              <DialogTitle align="center" style={DialogTittleStyle}>
                Citas del Paciente
              </DialogTitle>
              <DialogContent dividers style={DialogContentStyle}>
                {patientEvents.length > 0 ? (
                  patientEvents.map((event) => (
                    <Card key={event.id} style={CardStyle}>
                      <CardContent>
                        <Typography variant="h6">Tipo: {event.type}</Typography>
                        <Typography variant="body1">
                          <strong>Inicio:</strong>{" "}
                          {new Date(event.start).toLocaleString()}
                          <br />
                          <strong>Fin:</strong>{" "}
                          {new Date(event.end).toLocaleString()}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Typography variant="body1">
                    Este paciente aún no tiene una cita.
                  </Typography>
                )}
              </DialogContent>
            </Dialog>
          </Grid>
        </Grid>
      </Grid>
      <Paper style={paperStyleLarge}>
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          style={TypographyH4Style}
        >
          Historial Clínico
        </Typography>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyH5Style}
        >
          Antecedentes Gineco-Obstétricos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Menarca:</strong>{" "}
              {patientHistory?.menarca || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Ritmo:</strong> {patientHistory?.ritmo || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>IVSA:</strong> {patientHistory?.ivsa || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Parejas:</strong>{" "}
              {patientHistory?.parejas || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>G:</strong> {patientHistory?.g || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>P:</strong> {patientHistory?.p || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>A:</strong> {patientHistory?.a || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>C:</strong> {patientHistory?.c || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>MPF:</strong> {patientHistory?.mpf || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>FUM:</strong> {patientHistory?.fum || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>FPP:</strong> {patientHistory?.fpp || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Embarazo Ectópico:</strong>{" "}
              {patientHistory?.embarazoEctopico || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Cáncer Familiar:</strong>{" "}
              {patientHistory?.cancerFamiliar || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Dispareunia:</strong>{" "}
              {patientHistory?.dispareunia || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Tratamiento Hormonal:</strong>{" "}
              {patientHistory?.tratamientoHormonal || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Dismenorrea:</strong>{" "}
              {patientHistory?.dismenorrea || "Sin Registros"}
            </Typography>
          </Grid>
        </Grid>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyStyleWithMarginTop}
        >
          Antecedentes Personales Patológicos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Enfermedades:</strong>{" "}
              {patientHistory?.enfermedades || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Medicamentos:</strong>{" "}
              {patientHistory?.medicamentos || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Adicciones:</strong>{" "}
              {patientHistory?.adicciones || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Alergias:</strong>{" "}
              {patientHistory?.alergias || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Transfusiones:</strong>{" "}
              {patientHistory?.transfusiones || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Quirúrgicos:</strong>{" "}
              {patientHistory?.quirurgicos || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Grupo Sanguíneo:</strong>{" "}
              {patientHistory?.grupoSanguineo || "Sin Registros"}
            </Typography>
          </Grid>
        </Grid>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyStyleWithMarginTop}
        >
          Antecedentes No Patológicos y Familiares Oncológicos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>No Patológicos:</strong>{" "}
              {patientHistory?.antecedentesNoPatologicos || "Sin Registros"}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="body1">
              <strong>Familiares Oncológicos:</strong>{" "}
              {patientHistory?.antecedesntesFamOncologicos || "Sin Registros"}
            </Typography>
          </Grid>
        </Grid>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyStyleWithMarginTop}
        >
          Embarazos Anteriores
        </Typography>
        {patientHistory?.pregnancies &&
        patientHistory?.pregnancies.length > 0 ? (
          <Grid container spacing={2}>
            {patientHistory.pregnancies.map((pregnancy, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <List>
                  <ListItem>
                    <ListItemText
                      primary={`Año de Parto: ${
                        pregnancy.anoParto || "Sin Registros"
                      }`}
                      secondary={
                        <>
                          <Typography variant="body1">
                            <strong>Término:</strong>{" "}
                            {pregnancy?.termino || "Sin Registros"}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Resolución:</strong>{" "}
                            {pregnancy?.resolucion || "Sin Registros"}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Sexo:</strong>{" "}
                            {pregnancy?.sexo || "Sin Registros"}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Peso:</strong>{" "}
                            {pregnancy?.peso || "Sin Registros"}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Evolución:</strong>{" "}
                            {pregnancy?.evolucion || "Sin Registros"}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Alimentación:</strong>{" "}
                            {pregnancy?.alimentacion || "Sin Registros"}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Comentarios:</strong>{" "}
                            {pregnancy?.comentarios || "Sin Registros"}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                </List>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography variant="body1">
            No hay registros de embarazos.
          </Typography>
        )}
        <Box display="flex" justifyContent="center" mt={2}>
          {patientHistory ? (
            <Link href={`/UpdatePatientHistory?id=${patientId}`} passHref>
              <ButtonUpdate>Actualizar Historial Clínico</ButtonUpdate>
            </Link>
          ) : (
            <Link href={`/ClinicalHistory?id=${patientId}`} passHref>
              <ButtonAdd>Añadir Historial Clínico</ButtonAdd>
            </Link>
          )}
        </Box>
      </Paper>
    </Grid>
  );
}
