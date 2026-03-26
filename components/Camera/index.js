import { useRef, useState, useEffect } from 'react';
import { Box, Button, IconButton, Typography, Grid, Paper, Checkbox, Drawer, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { jsPDF } from 'jspdf';
import { useRouter } from 'next/router';
import { BoxStyle, BoxStyle2, BoxStyled3, Button2Style, VideoStyle, BottonStyle, CanvasStyle, TypographyStyle, PaperStyle, imgStyle, IconButtonStyle, iframeStyle } from './style';

const Camera = ({ patientId, patientName, studyDate }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedPhotos, setCapturedPhotos] = useState([]);
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);
  const [clinicData, setClinicData] = useState(null);
  const [logoUrl, setLogoUrl] = useState(null);
  const [logoEnabled, setLogoEnabled] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false); 
  const [dialogMessage, setDialogMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    const getVideoStream = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;
      } catch (err) {
        setCameraError('No se pudo acceder a la cámara. Asegúrate de tener una cámara disponible y de permitir el acceso.');
      }
    };

    getVideoStream();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    const fetchClinicData = async () => {
      const response = await fetch('/api/doctorReport');
      const data = await response.json();
      setClinicData(data[0]);

      if (data[0]?.image) {
        setLogoUrl('/api/Images');
        setLogoEnabled(true);
      }
    };

    fetchClinicData();
  }, []);

  const takePhoto = () => {
    const width = videoRef.current.videoWidth;
    const height = videoRef.current.videoHeight;

    canvasRef.current.width = width;
    canvasRef.current.height = height;

    const context = canvasRef.current.getContext('2d');
    context.drawImage(videoRef.current, 0, 0, width, height);
    const imageData = canvasRef.current.toDataURL('image/jpeg');

    const photoName = `Photo ${capturedPhotos.length + 1}`;

    setCapturedPhotos(prev => {
      if (prev.length < 10) {
        return [...prev, { name: photoName, imageData }];
      } else {
        setDialogMessage("No puedes capturar más de 10 fotos.");
        setDialogOpen(true);
        return prev;
      }
    });
  };

  const deletePhoto = (index) => {
    setCapturedPhotos(prev => prev.filter((_, i) => i !== index));
    setSelectedPhotos(prev => prev.filter(i => i !== index));
  };

  const handleSelectPhoto = (index) => {
    setSelectedPhotos(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      } else {
        return [...prev, index];
      }
    });
  };

  const openSaveDrawer = () => {
    if (selectedPhotos.length < 5) {
      setDialogMessage('Debes seleccionar al menos 5 fotos para guardar.');
      setDialogOpen(true);
      return;
    }
    saveSelectedPhotos();
  };

  const generatePDF = (photos, studyData) => {
    const pdf = new jsPDF();

    pdf.setFontSize(12);
    pdf.text(`Paciente: ${patientName}`, 10, 60);
    pdf.text(`Fecha: ${studyDate}`, 10, 70);

    if (clinicData) {
      pdf.text(`Clínica: ${clinicData.clinica}`, 10, 80);
      pdf.text(`Dirección: ${clinicData.direccion}`, 10, 90);
      pdf.text(`Responsable: ${clinicData.responsable}`, 10, 100);
      pdf.text(`Cédula: ${clinicData.cedula}`, 10, 110);
      pdf.text(`Contacto: ${clinicData.contacto}`, 10, 120);
      pdf.text(`Horario de Entrada: ${clinicData.horarioEntrada}`, 10, 130);
      pdf.text(`Horario de Cierre: ${clinicData.horarioCierre}`, 10, 140);
      if (clinicData.image) {
        pdf.addImage(clinicData.image.filePath, "JPEG", 10, 100, 50, 50);
      }
    }

    const imageStartY = 150;

    photos.forEach((photo, index) => {
      const imgData = photo.imageData;
      const yPosition = imageStartY + Math.floor(index / 4) * 60;
      const xPosition = 10 + (index % 4) * 45;
      pdf.addImage(imgData, "JPEG", xPosition, yPosition, 40, 40);
    });

    const infoStartY = imageStartY + Math.ceil(photos.length / 4) * 60 + 10;
    const studyInfo = `Vulva Vagina: ${studyData.vulva_vagina}\n` +
                      `Colposcopia: ${studyData.colposcopia}\n` +
                      `Cérvix: ${studyData.cervix}\n` +
                      `Zona de Transformación: ${studyData.zonaTransformacion}\n` +
                      `Epitelio Acetoblanco: ${studyData.epitelioAcetoblanco}\n` +
                      `Bordes: ${studyData.bordes}\n` +
                      `Superficie: ${studyData.superficie}\n` +
                      `Prueba de Schiller: ${studyData.pruebaSchiller}\n` +
                      `Observaciones: ${studyData.observaciones}\n` +
                      `Diagnóstico Colposcópico: ${studyData.diagnosticoColposcopico}\n` +
                      `Otras: ${studyData.otras}\n` +
                      `Plan de Acción: ${studyData.planAccion}`;

    pdf.text(studyInfo, 10, infoStartY);

    return pdf.output('datauristring');
  };

  const saveSelectedPhotos = async () => {
    const photosToSave = selectedPhotos.map(index => capturedPhotos[index]);
    const formattedDate = new Date(studyDate).toISOString().split('T')[0];
    const patientFolder = `${patientId}_${patientName}`;
    const folderPath = `pacientes/${patientFolder}/${formattedDate}`;

    try {
      const postResponse = await fetch('/api/photos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId,
          patientName,
          folderPath,
          photos: photosToSave,
        }),
      });

      if (!postResponse.ok) {
        throw new Error('Error al guardar las fotos');
      }

      const postData = await postResponse.json();
      setDialogMessage('Fotos guardadas correctamente.');
      setDialogOpen(true);

      const updateResponse = await fetch('/api/photos', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studyId: postData.savedInfo.idPatient,
          fecha: formattedDate,
          imagesPath: folderPath,
        }),
      });

      if (!updateResponse.ok) {
        throw new Error('Error al actualizar la información del estudio');
      }

      const studyResponse = await fetch(`/api/study?id=${postData.savedInfo.idPatient}`);
      if (!studyResponse.ok) {
        throw new Error('Error al obtener los detalles del estudio');
      }

      const studyDataArray = await studyResponse.json();
      const studyData = studyDataArray[0];

      const pdfDataUri = generatePDF(photosToSave, studyData);
      setPdfPreview(pdfDataUri);
      setOpenDrawer(true);

      setCapturedPhotos([]);
      setSelectedPhotos([]);
    } catch (error) {
      console.error(error);
      setDialogMessage('Ocurrió un error al guardar las fotos o al actualizar la información del estudio.');
      setDialogOpen(true);
    }
  };

  return (
    <Box sx={BoxStyle}>
      {cameraError && <Typography color="error">{cameraError}</Typography>}
      <Box sx={BoxStyle2}>
        <video ref={videoRef} autoPlay style={VideoStyle} />
      </Box>
      <Button onClick={takePhoto} variant="contained" color="primary" sx={BottonStyle}>
        Capturar Imagen
      </Button>
      <canvas ref={canvasRef} style={CanvasStyle} />

      {capturedPhotos.length > 0 && (
        <Box>
          <Typography variant="h6" sx={TypographyStyle }>Imágenes Capturadas:</Typography>
          <Grid container spacing={2}>
            {capturedPhotos.map((photo, index) => (
              <Grid item xs={2} key={index}>
                <Paper elevation={2} sx={PaperStyle}>
                  <img src={photo.imageData} alt={photo.name} style={imgStyle} />
                  <Typography variant="caption" sx={{ mt: 1 }}>{photo.name}</Typography>
                  <Checkbox
                    checked={selectedPhotos.includes(index)}
                    onChange={() => handleSelectPhoto(index)}
                    sx={{ position: 'absolute', top: 8, right: 8 }}
                  />
                  <IconButton onClick={() => deletePhoto(index)} sx={IconButtonStyle}>
                    <CloseIcon />
                  </IconButton>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            onClick={openSaveDrawer}
          >
            Guardar Estudio
          </Button>
        </Box>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Mensaje</DialogTitle>
        <DialogContent>
          <Typography>{dialogMessage}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} color="primary">Cerrar</Button>
        </DialogActions>
      </Dialog>

      <Drawer anchor="right" open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <Box sx={BoxStyled3}>
          <Typography variant="h6" align="center">Vista Previa del PDF:</Typography>
          <iframe src={pdfPreview} width="100%" height="800px" style={iframeStyle } title="PDF Preview" />

          <Button
            variant="contained"
            sx={Button2Style}
            onClick={() => router.push('/patients')}
          >
            Finalizar Estudio
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};

export default Camera;
