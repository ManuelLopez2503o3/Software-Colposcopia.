import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { TextField, MenuItem, Button, Grid, Select, FormControl, InputLabel, Typography, Box, Tabs, Tab, Paper, Autocomplete } from '@mui/material';
import { useStudies } from './hooks/useStudies';
import { createPatients } from '../NewPatients/hooks/createPatients';
import { jsPDF } from 'jspdf';
import { BoxStyle, BoxStyle1, FormControlStyle, ButtonStyle } from './styled';

const Study = () => {
  const router = useRouter();
  const { id, nombre } = router.query;

  const { updateStudy } = useStudies();
  const { patients, loading, error } = createPatients();
  const [isDataSaved, setIsDataSaved] = useState(false);
  const [patientData, setPatientData] = useState({
    patientId: id || '',
    nombre: nombre || '',
    fecha: new Date().toISOString().split("T")[0],
  });

  const [errors, setErrors] = useState({});
  const [tabIndex, setTabIndex] = useState(0);
  const [showCamera, setShowCamera] = useState(true);
  const [showPatientList, setShowPatientList] = useState(true);
  const [pdfPreview, setPdfPreview] = useState(null);
  const [clinicData, setClinicData] = useState(null);
  const [logoUrl, setLogoUrl] = useState(null);
  const [logoEnabled, setLogoEnabled] = useState(false);
  

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPatientData({
      ...patientData,
      [name]: value,
    });
  };

  const recentPatients = patients.slice(1).reverse();

  const handlePatientSelect = (event, newValue) => {
    if (newValue) {
      setPatientData({
        ...patientData,
        patientId: newValue.id,
        nombre: newValue.nombre,
      });
    } else {
      setPatientData({
        ...patientData,
        patientId: '',
        nombre: '',
      });
    }
  };

  const isPatientSelected = () => {
    return !!patientData.patientId;
  };

  const handleSave = async () => {
  console.log("Datos antes de enviar:", patientData);

  const newErrors = {};
  if (!patientData.fecha) newErrors.fecha = "La fecha es requerida.";
  if (!patientData.vulva_vagina) newErrors.vulva_vagina = "La vulva vaginal es requerida.";
  if (!patientData.colposcopia) newErrors.colposcopia = "La colposcopia es requerida.";
  if (!patientData.cervix) newErrors.cervix = "El cérvix es requerido.";
  if (!patientData.zonaTransformacion) newErrors.zonaTransformacion = "La zona de transformación es requerida.";
  if (!patientData.epitelioAcetoblanco) newErrors.epitelioAcetoblanco = "El epitelio acetoblanco es requerido.";
  if (!patientData.superficie) newErrors.superficie = "La superficie es requerida.";
  if (!patientData.pruebaSchiller) newErrors.pruebaSchiller = "La prueba de Schiller es requerida.";
  if (!patientData.observaciones) newErrors.observaciones = "Las observaciones son requeridas.";
  if (!patientData.diagnosticoColposcopico) newErrors.diagnosticoColposcopico = "El diagnóstico colposcópico es requerido.";
  if (!patientData.otras) newErrors.otras = "Otras observaciones son requeridas.";
  if (!patientData.planAccion) newErrors.planAccion = "Plan de acción es requerida.";
  if (!patientData.bordes) newErrors.bordes = "Los bordes son requeridos.";

  setErrors(newErrors);
  if (Object.keys(newErrors).length > 0) return;

  try {
    if (!patientData.patientId) {
      throw new Error('El ID del paciente es requerido para actualizar el estudio');
    }

    console.log('Enviando solicitud PUT con los siguientes datos:', patientData);

    const response = await fetch('/api/study', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(patientData),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Error al actualizar el estudio: ${errorData}`);
    }

    const updatedStudy = await response.json();
    setIsDataSaved(true);
    setShowPatientList(false);

    console.log('Datos del estudio actualizados:', updatedStudy);
  } catch (error) {
    console.error(error);
    alert('Ocurrió un error al guardar el estudio');
  }
};
  return (
    <Box sx={BoxStyle}>
      <Grid container spacing={5}>
        <Grid item xs={10}>
    
            <Box component="form" onSubmit={(e) => { e.preventDefault(); handleSave(); }} sx={BoxStyle1}>
              <Paper style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', marginTop: '40px' }}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="h4" gutterBottom align="center">
                      Nuevo Estudio ({patientData.nombre ? `${patientData.nombre}` : 'Sin seleccionar paciente'})
                    </Typography>
                  </Grid>
                  {!isPatientSelected() && (
                    <Grid item xs={12}>
                      <Autocomplete
                        options={patients}
                        getOptionLabel={(option) => option.nombre}
                        onChange={handlePatientSelect}
                        filterOptions={(options, state) =>
                          state.inputValue ? options.filter((option) =>
                            option.nombre.toLowerCase().includes(state.inputValue.toLowerCase())
                          ) : []
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Nombre del Paciente"
                            variant="outlined"
                            fullWidth
                            name="nombre"
                            value={patientData.nombre}
                            onChange={handleChange}
                            error={!!errors.patientId}
                            helperText={errors.patientId}
                          />
                        )}
                      />
                    </Grid>
                  )}
                  <Grid item xs={12}>
                      <TextField
                        label="Fecha de Estudio"
                        type="date"
                        name="fecha"
                        value={patientData.fecha}
                        onChange={handleChange}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        error={!!errors.fecha}
                        helperText={errors.fecha}
                      />
                    </Grid>
                    <Grid item xs={5}>
                      <TextField
                        label="Vulva y Vagina"
                        multiline
                        rows={4}
                        name="vulva_vagina"
                        value={patientData.vulva_vagina}
                        onChange={handleChange}
                        fullWidth
                        error={!!errors.vulva_vagina}
                        helperText={errors.vulva_vagina}
                      />
                  </Grid>
                  <Grid item xs={2}>
                    <FormControl fullWidth error={!!errors.colposcopia} style={FormControlStyle}>
                      <TextField
                        select
                        label="Colposcopia"
                        name="colposcopia"
                        value={patientData.colposcopia || ""}
                        onChange={handleChange}
                        error={!!errors.vulva_vagina}
                      >
                        <MenuItem value="Adecuada">Adecuada</MenuItem>
                        <MenuItem value="No adecuada">No adecuada</MenuItem>
                      </TextField>
                      {errors.colposcopia && <Typography color="error">{errors.colposcopia}</Typography>}
                    </FormControl>
                  
                    <FormControl fullWidth error={!!errors.epitelioAcetoblanco}>
                      <TextField
                        select
                        label="Epitelio Acetoblanco"
                        name="epitelioAcetoblanco"
                        value={patientData.epitelioAcetoblanco || ""}
                        onChange={handleChange}
                        error={!!errors.epitelioAcetoblanco}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Presente">Presente</MenuItem>
                        <MenuItem value="Ausente">Ausente</MenuItem>
                        <MenuItem value="Blanco Fino">Blanco Fino</MenuItem>
                        <MenuItem value="Blanco Grueso">Blanco Grueso</MenuItem>
                        <MenuItem value="Acetofugaz">Acetofugaz</MenuItem>
                      </TextField>
                      {errors.epitelioAcetoblanco && <Typography color="error">{errors.epitelioAcetoblanco}</Typography>}
                    </FormControl>
                
                  </Grid>

                  <Grid item xs={2}>
                    <FormControl fullWidth error={!!errors.cervix} style={FormControlStyle}>
                      <TextField
                        select
                        label="Cervix"
                        name="cervix"
                        value={patientData.cervix || ""}
                        onChange={handleChange}
                        error={!!errors.cervix}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Autrofico">Autrófico</MenuItem>
                        <MenuItem value="Eutrofico">Eutrófico</MenuItem>
                        <MenuItem value="Hipertrofico">Hipertrófico</MenuItem>
                        <MenuItem value="Hipotrofico">Hipotrófico</MenuItem>
                      </TextField>
                      {errors.cervix && <Typography color="error">{errors.cervix}</Typography>}
                    </FormControl>
                 
               
                    <FormControl fullWidth error={!!errors.bordes}>
                      <TextField
                        select
                        label="Bordes"
                        name="bordes"
                        value={patientData.bordes || ""}
                        onChange={handleChange}
                        error={!!errors.bordes}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Definidos">Definidos</MenuItem>
                        <MenuItem value="Difusos">Difusos</MenuItem>
                        <MenuItem value="Con Relieve">Con Relieve</MenuItem>
                        <MenuItem value="Sin Relieve">Sin Relieve</MenuItem>
                      </TextField>
                      {errors.bordes && <Typography color="error">{errors.bordes}</Typography>}
                    </FormControl>
                  </Grid>
                  <Grid item xs={3}>
                    <FormControl fullWidth error={!!errors.zonaTransformacion}  style={FormControlStyle}>
                      <TextField
                        select
                        label="Zona de Transformación"
                        name="zonaTransformacion"
                        value={patientData.zonaTransformacion || ""}
                        onChange={handleChange}
                        error={!!errors.zonaTransformacion}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Normal">Normal</MenuItem>
                        <MenuItem value="Tipo 1">Tipo 1</MenuItem>
                        <MenuItem value="Tipo 2">Tipo 2</MenuItem>
                        <MenuItem value="Tipo 3">Tipo 3</MenuItem>
                        <MenuItem value="Anormal">Anormal</MenuItem>
                        <MenuItem value="Pequeña">Pequeña</MenuItem>
                        <MenuItem value="Intermedia">Intermedia</MenuItem>
                        <MenuItem value="Amplia">Amplia</MenuItem>
                      </TextField>
                      {errors.zonaTransformacion && <Typography color="error">{errors.zonaTransformacion}</Typography>}
                    </FormControl>
                    
                    <FormControl fullWidth error={!!errors.superficie}>
                      <TextField
                        select
                        label="Superficie"
                        name="superficie"
                        value={patientData.superficie || ""}
                        onChange={handleChange}
                        error={!!errors.superficie}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Micropapilar">Micropapilar</MenuItem>
                        <MenuItem value="Puntilleo Fino">Puntilleo Fino</MenuItem>
                        <MenuItem value="Puntilleo Grueso">Puntilleo Grueso</MenuItem>
                        <MenuItem value="Mosaico Fino">Mosaico Fino</MenuItem>
                        <MenuItem value="Mosaico Grueso">Mosaico Grueso</MenuItem>
                      </TextField>
                      {errors.superficie && <Typography color="error">{errors.superficie}</Typography>}
                    </FormControl>
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl fullWidth error={!!errors.pruebaSchiller}  style={FormControlStyle}>
                      <TextField
                        select
                        label="Prueba de Schiller"
                        name="pruebaSchiller"
                        value={patientData.pruebaSchiller || ""}
                        onChange={handleChange}
                        error={!!errors.pruebaSchiller}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Positivo">Positivo</MenuItem>
                        <MenuItem value="Negativo">Negativo</MenuItem>
                      </TextField>
                      {errors.pruebaSchiller && <Typography color="error">{errors.pruebaSchiller}</Typography>}
                    </FormControl>
                  
                    <FormControl fullWidth error={!!errors.diagnosticoColposcopico}>
                      <TextField
                        select
                        label="Diagnóstico Colposcópico"
                        name="diagnosticoColposcopico"
                        value={patientData.diagnosticoColposcopico || ""}
                        onChange={handleChange}
                        error={!!errors.diagnosticoColposcopico}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Sin Alteraciones">Sin Alteraciones</MenuItem>
                        <MenuItem value="Alteraciones Inflamatorias">Alteraciones Inflamatorias</MenuItem>
                        <MenuItem value="IVPH">IVPH</MenuItem>
                        <MenuItem value="NIC">NIC</MenuItem>
                        <MenuItem value="Neoplasia Invasora">Neoplasia Invasora</MenuItem>
                        <MenuItem value="Lesiones Sugestivas de Invasión">Lesiones Sugestivas de Invasión</MenuItem>
                        <MenuItem value="Lesion Intraepitelial de Bajo Grado (LIBG)">Lesion Intraepitelial de Bajo Grado (LIBG)</MenuItem>
                        <MenuItem value="Lesion Intraepitelial de Alto Grado (LIAG)">Lesion Intraepitelial de Alto Grado (LIAG)</MenuItem>
                      </TextField>
                      {errors.diagnosticoColposcopico && <Typography color="error">{errors.diagnosticoColposcopico}</Typography>}
                    </FormControl>
      
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="Observaciones"
                      multiline
                      rows={4}
                      name="observaciones"
                      value={patientData.observaciones}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.observaciones}
                      helperText={errors.observaciones}
                    />
                  </Grid>

                  <Grid item xs={4}>
                    <FormControl fullWidth error={!!errors.otras}>
                      <TextField
                        select
                        label="Otras"
                        multiline  
                        rows={4}
                        name="otras"
                        value={patientData.otras || ""}
                        onChange={handleChange}
                        error={!!errors.otras}
                      >
                        <MenuItem value="" disabled>
                          <em>Selecciona una opción</em>
                        </MenuItem>
                        <MenuItem value="Ninguna">Ninguna</MenuItem>
                        <MenuItem value="Condilomas">Condilomas</MenuItem>
                        <MenuItem value="Pólipo">Pólipo</MenuItem>
                        <MenuItem value="Quistes">Quistes</MenuItem>
                        <MenuItem value="Fibroma">Fibroma</MenuItem>
                        <MenuItem value="Adenosis">Adenosis</MenuItem>
                        <MenuItem value="Eversion Glandular">Eversion Glandular</MenuItem>
                        <MenuItem value="Deciduosis">Deciduosis</MenuItem>
                      </TextField>
                      {errors.otras && <Typography color="error">{errors.otras}</Typography>}
                    </FormControl>
                  </Grid>
  
                  <Grid item xs={8}>
                    <TextField
                      label="Plan de Acción"
                      multiline
                      rows={4}
                      name="planAccion"
                      value={patientData.planAccion}
                      onChange={handleChange}
                      fullWidth
                      error={!!errors.planAccion}
                      helperText={errors.planAccion}
                    />
                  </Grid>
                  <Grid item xs={12}>
                  <Button variant="contained" color="primary" sx={ButtonStyle} onClick={handleSave}>Guardar Estudio</Button>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Study;
