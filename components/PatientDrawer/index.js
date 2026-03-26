import React, { useEffect, useState } from "react";
import { Grid,Box,Dialog,DialogTitle,DialogContent,DialogContentText,DialogActions,Button, } from "@mui/material";
import Link from "next/link";
import axios from "axios";
import moment from "moment";
import { useRouter } from "next/router";
import { StyledDrawer,BoxContainer,BoxHeader,Title,IconButtonStyled,AvatarStyled,Label,Value,StudyBox,StudyText,NoStudyText,BoxStyled,BoxHeade,PersonIconStyle, } from "./styled";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import { ButtonPrimary } from "../../utils/GlobalStyle";

const PatientDrawer = ({ open, handleClose, patient }) => {
  const [studyInfo, setStudyInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState(false);

  const handleClick = () => {
    router.push(`/PatientProfile?id=${patient.id}`);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleRedirect = () => {
    setOpenDialog(false);
    router.push("/personalizareporte");
  };

  useEffect(() => {
    const fetchStudyInfo = async () => {
      if (patient && patient.id) {
        try {
          const response = await axios.get(`/api/study?id=${patient.id}`);
          setStudyInfo(response.data);
        } catch (error) {
          console.error("Error fetching study information:", error);
          setError("No se pudieron cargar los estudios.");
        }
      }
    };

    fetchStudyInfo();
  }, [patient]);

  const createStudy = async () => {
    if (loading) return;
    if (patient && patient.id) {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get("/api/doctorReport");
        const clinics = response.data;

        if (clinics.length === 0) {
          setError(
            "No hay clínicas registradas. No se puede crear un estudio."
          );
          setOpenDialog(true);
          setLoading(false);
          return;
        }

        const studyResponse = await axios.post("/api/study", {
          patientId: patient.id,
        });

        setStudyInfo((prevState) => [...prevState, studyResponse.data]);

        router.push(
          `/Study?id=${patient.id}&nombre=${patient.nombre}&edad=${patient.Edad}`
        );
      } catch (error) {
        console.error("Error al verificar clínicas o crear el estudio:", error);
        setError("Hubo un error al verificar las clínicas o crear el estudio.");
      } finally {
        setLoading(false);
      }
    }
  };

  if (!patient) return null;

  const latestStudy = studyInfo?.reduce((latest, current) => {
    const currentFecha = moment(current.fecha);
    const latestFecha = moment(latest.fecha);
    return currentFecha.isAfter(latestFecha) ? current : latest;
  }, studyInfo[0]);

  return (
    <StyledDrawer anchor="right" open={open} onClose={handleClose}>
      <BoxContainer role="presentation">
        <IconButtonStyled onClick={handleClose}>
          <CloseIcon />
        </IconButtonStyled>
        <BoxStyled>
          <BoxHeader>
            <Title variant="h6">Información del Paciente</Title>
          </BoxHeader>

          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            mb={3}
          >
            <AvatarStyled>
              <PersonIcon sx={PersonIconStyle} />
            </AvatarStyled>
          </Box>

          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Label variant="body1">Nombre:</Label>
              <Value variant="body2">{patient.nombre || "No disponible"}</Value>
            </Grid>

            <Grid item xs={6}>
              <Label variant="body1">Sexo:</Label>
              <Value variant="body2">{patient.sexo || "No disponible"}</Value>
            </Grid>

            <Grid item xs={6}>
              <Label variant="body1">Contacto:</Label>
              <Value variant="body2">
                {patient.contacto || "No disponible"}
              </Value>
            </Grid>

            <Grid item xs={6}>
              <Label variant="body1">Fecha de Nacimiento:</Label>
              <Value variant="body2">
                {patient.fecha_nacimiento || "No disponible"}
              </Value>
            </Grid>

            <Grid item xs={12}>
              <Label variant="body1">Información Adicional:</Label>
              <Value variant="body2">
                {patient.informacion_adicional || "No disponible"}
              </Value>
            </Grid>
          </Grid>

          <Box
            mt={2}
            display="flex"
            justifyContent="center"
            flexDirection="column"
            alignItems="center"
          >
            <ButtonPrimary
              variant="contained"
              size="small"
              onClick={createStudy}
              disabled={loading}
              style={{
                marginBottom: "10px",
                width: "180px",
                textAlign: "center",
              }}
            >
              {loading ? "Creando..." : "Nuevo Estudio"}
            </ButtonPrimary>
            <Dialog open={openDialog} onClose={handleCloseDialog}>
              <DialogTitle>Atención</DialogTitle>
              <DialogContent>
                <DialogContentText>
                  Primero tienes que agregar una clínica para poder crear un
                  estudio.
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleCloseDialog} color="secondary">
                  Cancelar
                </Button>
                <Button onClick={handleRedirect} color="primary">
                  Ir a Clínicas
                </Button>
              </DialogActions>
            </Dialog>

            <Link
              href={`/PatientProfile?id=${patient.id}`}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              <ButtonPrimary
                variant="contained"
                size="medium"
                style={{ width: "180px" }}
                onClick={handleClick}
              >
                Ver Perfil Completo
              </ButtonPrimary>
            </Link>
          </Box>

          {latestStudy ? (
            <StudyBox>
              <BoxHeade>
                <Title variant="h6">Información del Estudio Realizado</Title>
              </BoxHeade>

              <div>
                <StudyText variant="body1">
                  <strong>Fecha del estudio:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {latestStudy.fecha
                    ? moment(latestStudy.fecha).format("DD/MM/YYYY")
                    : "No disponible"}
                </StudyText>
              </div>

              <div>
                <StudyText variant="body1">
                  <strong>Colposcopia:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {latestStudy.colposcopia || "No disponible"}
                </StudyText>
              </div>

              <div>
                <StudyText variant="body1">
                  <strong>Cervix:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {latestStudy.cervix || "No disponible"}
                </StudyText>
              </div>

              <div>
                <StudyText variant="body1">
                  <strong>Bordes:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {latestStudy.bordes || "No disponible"}
                </StudyText>
              </div>

              <div>
                <StudyText variant="body1">
                  <strong>Diagnóstico Colposcópico:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {latestStudy.diagnosticoColposcopico || "No disponible"}
                </StudyText>
              </div>
              <div>
                <StudyText variant="body1">
                  <strong>Prueba de Schiller:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {latestStudy.pruebaSchiller || "No disponible"}
                </StudyText>
              </div>
            </StudyBox>
          ) : (
            <NoStudyText variant="body1">
              <center>No hay estudios disponibles para este paciente.</center>
            </NoStudyText>
          )}
        </BoxStyled>
      </BoxContainer>
    </StyledDrawer>
  );
};

export default PatientDrawer;
