import { useState, useEffect } from "react";
import { Box, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { CustomDrawer, DrawerContent, BoxHeade, InfoContainer, HorizontalContainer, StudyText, Title, IconButtonStyled } from "./styled";
import { jsPDF } from "jspdf";

const StudyDrawer = ({ open, handleClose, study }) => {
  if (!study) return null;

  const [openPdfDrawer, setOpenPdfDrawer] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  const handlePdfClick = () => {
    if (study.pdfPath) {
      setPdfUrl(study.pdfPath);
      setOpenPdfDrawer(true);
    } else {
      console.log("No hay PDF disponible");
    }
  };

  return (
    <CustomDrawer anchor="right" open={open} onClose={handleClose}>
      <DrawerContent role="presentation" style={{ paddingTop: "40px" }}>
        <InfoContainer>
          <IconButtonStyled onClick={handleClose}>
            <CloseIcon />
          </IconButtonStyled>
          <BoxHeade>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              width="100%"
            >
              <Title variant="h6">Información del Estudio Realizado</Title>
              <IconButton
                color="grey"
                sx={{ marginLeft: 1 }}
                onClick={handlePdfClick}
              >
                <PictureAsPdfIcon fontSize="large" sx={{ color: "#66666" }} />
              </IconButton>
            </Box>
          </BoxHeade>
          <Box>
            <div>
              <HorizontalContainer>
                <div>
                  <StudyText variant="body1">
                    <strong>Paciente:</strong>
                  </StudyText>
                  <StudyText variant="body2">
                    {study.patient ? study.patient.nombre : "Sin nombre"}
                  </StudyText>
                </div>

                <div>
                  <StudyText variant="body1">
                    <strong>Fecha del estudio:</strong>
                  </StudyText>
                  <StudyText variant="body2">{study.fecha}</StudyText>
                </div>
                <div>
                  <StudyText variant="body1">
                    <strong>Colposcopia:</strong>
                  </StudyText>
                  <StudyText variant="body2">{study.colposcopia}</StudyText>
                </div>
              </HorizontalContainer>
            </div>

            <div>
              <StudyText variant="body1">
                <strong>Vulva y Vagina:</strong>
              </StudyText>
              <StudyText variant="body2">{study.vulva_vagina}</StudyText>
            </div>
            <HorizontalContainer>
              <div>
                <StudyText variant="body1">
                  <strong>Cervix:</strong>
                </StudyText>
                <StudyText variant="body2">{study.cervix}</StudyText>
              </div>
              <div>
                <StudyText variant="body1">
                  <strong>Zona de Transformación:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {study.zonaTransformacion}
                </StudyText>
              </div>
              <div>
                <StudyText variant="body1">
                  <strong>Epitelio Acetoblanco:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {study.epitelioAcetoblanco}
                </StudyText>
              </div>
            </HorizontalContainer>
            <HorizontalContainer>
              <div>
                <StudyText variant="body1">
                  <strong>Bordes:</strong>
                </StudyText>
                <StudyText variant="body2">{study.bordes}</StudyText>
              </div>
              <div>
                <StudyText variant="body1">
                  <strong>Superficie:</strong>
                </StudyText>
                <StudyText variant="body2">{study.superficie}</StudyText>
              </div>
              <div>
                <StudyText variant="body1">
                  <strong>Prueba de Schiller:</strong>
                </StudyText>
                <StudyText variant="body2">{study.pruebaSchiller}</StudyText>
              </div>
            </HorizontalContainer>
            <div>
              <StudyText variant="body1">
                <strong>Observaciones:</strong>
              </StudyText>
              <StudyText variant="body2">{study.observaciones}</StudyText>
            </div>
            <HorizontalContainer>
              <div>
                <StudyText variant="body1">
                  <strong>Diagnóstico Colposcópico:</strong>
                </StudyText>
                <StudyText variant="body2">
                  {study.diagnosticoColposcopico}
                </StudyText>
              </div>
              <div>
                <StudyText variant="body1">
                  <strong>Otras:</strong>
                </StudyText>
                <StudyText variant="body2">{study.otras}</StudyText>
              </div>
            </HorizontalContainer>
            <div>
              <StudyText variant="body1">
                <strong>Plan de acción:</strong>
              </StudyText>
              <StudyText variant="body2">{study.planAccion}</StudyText>
            </div>
          </Box>
        </InfoContainer>
      </DrawerContent>

      <CustomDrawer
        anchor="right"
        open={openPdfDrawer}
        onClose={() => setOpenPdfDrawer(false)}
      >
        <Box sx={{ width: 780, padding: 2 }}>
          <Title variant="h6" align="center">
            Vista Previa del PDF
          </Title>

          {pdfUrl && (
            <iframe
              src={pdfUrl}
              width="100%"
              height="600"
              style={{ border: "none" }}
            />
          )}

          <Button
            variant="contained"
            sx={{ align: "center", marginTop: 2 }}
            onClick={() => setOpenPdfDrawer(false)}
          >
            Cerrar Vista Previa
          </Button>
        </Box>
      </CustomDrawer>
    </CustomDrawer>
  );
};

export default StudyDrawer;
