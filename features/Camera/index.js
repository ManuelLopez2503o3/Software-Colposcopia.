import { Box, Button, Typography, Grid, Paper, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CameraIcon from '@mui/icons-material/Camera';
import DescriptionIcon from '@mui/icons-material/Description';
import { useRef, useState, useEffect } from 'react';
import TabsVertical from './Components/tabs'; 
import FormStudy from './Components/formStudy'; 
import { useRouter } from 'next/router';
import { BoxStyled, BoxStyled1, BoxStyled2, videoStyle, TypographyStyle, canvasStyle, CheckboxStyle, PaperStyle, imgStyle, TypographyStyle2, IconButtonStyle, ButtonStyle, BoxStyled3, BoxStyle4 } from './styled';

const Camera = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedPhotos, setCapturedPhotos] = useState([]); 
  const [selectedPhotos, setSelectedPhotos] = useState([]); 
  const [cameraError, setCameraError] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');
  const [selectAll, setSelectAll] = useState(false);
  const [activeTab, setActiveTab] = useState('camera'); 

  const router = useRouter();
  const { id, nombre } = router.query;

  const [patientData, setPatientData] = useState({
    id: '',
    nombre: '',
    fecha: new Date().toISOString().split("T")[0], 
  });

  useEffect(() => {
    if (router.isReady && id && nombre && !dialogMessage) {
      setDialogMessage('No se puede cambiar de página hasta que sea completado el estudio del paciente');
      setDialogOpen(true);
    }
  }, [router.isReady, id, nombre, dialogMessage]);
  
  useEffect(() => {
    if (id && nombre) {
      setPatientData({
        id,
        nombre,
        fecha: new Date().toISOString().split("T")[0],
      });
      setDialogMessage('No se puede cambiar de página hasta que sea completado el estudio del paciente');
      setDialogOpen(true);
    }
  }, [id, nombre]);

  useEffect(() => {
    const getVideoStream = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;
      } catch (err) {
        setDialogMessage('No se pudo acceder a la cámara. Asegúrate de tener una cámara disponible y de permitir el acceso.');
        setDialogOpen(true);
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

  const takePhoto = () => {
    setCapturedPhotos(prev => {
      if (prev.length >= 10) {
        setDialogMessage('Has alcanzado el límite de 10 fotos.');
        setDialogOpen(true);
        return prev;
      }
  
      const width = videoRef.current.videoWidth;
      const height = videoRef.current.videoHeight;
      canvasRef.current.width = width;
      canvasRef.current.height = height;
      const context = canvasRef.current.getContext('2d');
      context.drawImage(videoRef.current, 0, 0, width, height);
      const imageData = canvasRef.current.toDataURL('image/jpeg');
      const photoName = `Photo ${prev.length + 1}`;
  
      const newCapturedPhotos = [...prev, { name: photoName, imageData }];
      console.log('Fotos capturadas:', newCapturedPhotos); 
      return newCapturedPhotos;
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

  const handleSelectAllPhotos = () => {
    if (selectAll) {
      setSelectedPhotos([]);
    } else {
      const allPhotoIndexes = capturedPhotos.map((_, index) => index);
      setSelectedPhotos(allPhotoIndexes);
    }
    setSelectAll(!selectAll);
  };

  const openSaveDrawer = () => {
    if (selectedPhotos.length < 4) {
      setDialogMessage('Debes seleccionar al menos 4 fotos para guardar.');
      setDialogOpen(true);
      return;
    }

    stopCamera();
  
    saveSelectedPhotos();
  };
  
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };
  

  const saveSelectedPhotos = async () => {
    console.log('capturedPhotos:', capturedPhotos);
    console.log('selectedPhotos:', selectedPhotos);
    const photosToSave = selectedPhotos.map(index => capturedPhotos[index]);
    console.log('Fotos seleccionadas:', photosToSave);

    if (photosToSave.some(photo => !photo)) {
      setDialogMessage('Algunas fotos seleccionadas no son válidas.');
      setDialogOpen(true);
      return;
    }

    const formattedDate = patientData.fecha;
    const patientFolder = `${patientData.id}_${patientData.nombre}`;
    const folderPath = `pacientes/${patientFolder}/${formattedDate}`;
  
    try {
      const postResponse = await fetch('/api/photos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId: patientData.id,
          patientName: patientData.nombre,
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
     
      setActiveTab('save');
    } catch (error) {
      console.error(error);
      setDialogMessage('Ocurrió un error al guardar las fotos o al actualizar la información del estudio.');
      setDialogOpen(true);
    }
  };

  useEffect(() => {
    console.log("Fotos seleccionadas:", selectedPhotos);
  }, [selectedPhotos]);

  useEffect(() => {
    console.log('Fotos seleccionadas para FormStudy:', selectedPhotos.map(index => capturedPhotos[index]));
  }, [capturedPhotos, selectedPhotos]);

  const tabs = [
    {
      name: 'camera',
      label: 'Cámara',
      icon: <CameraIcon />,
      content: (
        <Box sx={BoxStyled}>
          <Box sx={BoxStyled1}>
            {cameraError && <Typography color="error">{cameraError}</Typography>}

            <Box sx={BoxStyled2}>
              <video ref={videoRef} autoPlay style={videoStyle} />
            </Box>

            <Button onClick={takePhoto} variant="contained" color="primary" sx={ButtonStyle}>
              Capturar Imagen
            </Button>

            <canvas ref={canvasRef} style={canvasStyle} />

            {capturedPhotos.length > 0 && (
              <Box>
                <Typography variant="h6" sx={TypographyStyle}>Imágenes Capturadas:</Typography>
                <Typography variant="body1" sx={TypographyStyle}>Seleccionar todas las fotos</Typography>

                <Checkbox
                  checked={selectAll}
                  onChange={handleSelectAllPhotos}
                  sx={CheckboxStyle}
                  inputProps={{ 'aria-label': 'Seleccionar todas las fotos' }}
                />
                <Grid container spacing={2}>
                  {capturedPhotos.map((photo, index) => (
                    <Grid item xs={2.4} key={index}>
                      <Paper elevation={2} sx={PaperStyle}>
                        <img
                          src={photo.imageData}
                          alt={photo.name}
                          style={imgStyle}
                        />
                        <Typography variant="caption" sx={TypographyStyle2}>{photo.name}</Typography>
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
                <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={openSaveDrawer}>Continuar</Button>
              </Box>
            )}
          </Box>
        </Box>
      ),
    },
    {
      name: 'save',
      label: 'Estudio',
      icon: <DescriptionIcon />,
      content: (
        <Box sx={BoxStyled3}>
          <FormStudy photos={selectedPhotos.map(index => capturedPhotos[index])} />
        </Box>
      ),
    },
  ];

  return (
    <Box sx={BoxStyle4}>
      <TabsVertical 
        tabs={tabs} 
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)} 
      />
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Mensaje</DialogTitle>
        <DialogContent>
          <Typography>{dialogMessage}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} color="primary">Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Camera;
