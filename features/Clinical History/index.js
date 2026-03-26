import React, { useState } from 'react';
import { usePatientHistory } from './hooks/usePatientHistory';
import { ButtonPrimary, ButtonAdd, ButtonDelete } from '../../utils/GlobalStyle';
import { useRouter } from 'next/router';
import { TextField, Typography, Grid, Paper, MenuItem, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { FixedBox, customPaperStyle, customTypographyStyle, customTypographyH5Style, errorMessageStyle, customTypographyH5StyleWithMargin, customTextFieldStyle } from './styled';

const PatientHistoryList = () => {
  const {createPatientHistory,} = usePatientHistory();
  const router = useRouter();
  const { id } = router.query;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');
  const [newPatientHistory, setNewPatientHistory] = useState({ patientId: id || '', menarca: '', ritmo: '', ivsa: '', parejas: '', g: '', p: '', a: '', c: '', mpf: '', fum: '', fpp: '', embarazoEctopico: '', cancerFamiliar: '', dispareunia: '', tratamientoHormonal: '', dismenorrea: '', enfermedades: '', medicamentos: '', adicciones: '', alergias: '', transfusiones: '', quirurgicos: '', grupoSanguineo: '', antecedentesNoPatologicos: '', antecedesntesFamOncologicos: '', pregnancies: [] });
  const [newPregnacy, setNewPregnacy] = useState({ anoParto: '', termino: '', resolucion: '', sexo: '', peso: '', evolucion: '', alimentacion: '', comentarios: '' });
  const [errors, setErrors] = useState({});
  const Validacion = () => {
    const errors = {};
    const fieldsToValidate = [
      "menarca", "ritmo", "ivsa", "parejas", "g", "p", "a", "c", "mpf", "fum",
      "fpp", "embarazoEctopico", "cancerFamiliar", "dispareunia", "tratamientoHormonal",
      "dismenorrea", "enfermedades", "medicamentos", "adicciones", "alergias",
      "transfusiones", "quirurgicos", "grupoSanguineo", "antecedentesNoPatologicos",
      "antecedesntesFamOncologicos"];

    fieldsToValidate.forEach(field => {
      if (!newPatientHistory[field]?.trim()) {
        errors[field] = 'El campo es requerido';
      }
    });
    return errors;
  };

  const handleCreatePatientHistory = async () => {
    const validationErrors = Validacion();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      await createPatientHistory(newPatientHistory);
      setDialogMessage('Historial Clínico Creado con Éxito');
      setDialogOpen(true);
      setNewPatientHistory({ patientId: id || '', menarca: '', ritmo: '', ivsa: '', parejas: '', g: '', p: '', a: '', c: '', mpf: '', fum: '', fpp: '', embarazoEctopico: '', cancerFamiliar: '', dispareunia: '', tratamientoHormonal: '', dismenorrea: '', enfermedades: '', medicamentos: '', adicciones: '', alergias: '', transfusiones: '', quirurgicos: '', grupoSanguineo: '', antecedentesNoPatologicos: '', antecedesntesFamOncologicos: '', pregnancies: [] });
      setNewPregnacy({ anoParto: '', termino: '', resolucion: '', sexo: '', peso: '', evolucion: '', alimentacion: '', comentarios: '' });
      setTimeout(() => {router.back();}, 1500);
      setErrors({});
    } catch (error) {
      setDialogMessage('Error al crear el historial:', error);
      setDialogOpen(true);
    }
  };

  const handleHistoryChange = (e) => {
    const { name, value } = e.target;
    setNewPatientHistory((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const handlePregnacyChange = (e) => {
    const { name, value } = e.target;
    setNewPregnacy((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const addPregnacy = () => {
    setNewPatientHistory((prevState) => ({...prevState, pregnancies: [...prevState.pregnancies, newPregnacy]}));
    setNewPregnacy({ anoParto: '', termino: '', resolucion: '', sexo: '', peso: '', evolucion: '', alimentacion: '', comentarios: '' });
  };
  const removeRegistroEmbarazo = (index) => {
    const updatedPregnancies = newPatientHistory.pregnancies.filter((_, i) => i !== index);
    setNewPatientHistory({ ...newPatientHistory, pregnancies: updatedPregnancies });
  };

  return (
    <FixedBox>
      <Paper style={customPaperStyle}>
      <Typography variant="h4" gutterBottom align="center" style={customTypographyStyle}>
          Historial Clínico
        </Typography>
        <Typography variant="h5" gutterBottom align="center" style={customTypographyH5Style}>
          Antecedentes Gineco-Obstétricos
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Menarca"
              value={newPatientHistory.menarca}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  menarca: e.target.value,
                })
              }
            />
            {errors.menarca && <div style={errorMessageStyle}>{errors.menarca}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Ritmo"
              value={newPatientHistory.ritmo}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  ritmo: e.target.value,
                })
              }
            />
            {errors.ritmo && <div style={errorMessageStyle}>{errors.ritmo}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="IVSA"
              value={newPatientHistory.ivsa}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  ivsa: e.target.value,
                })
              }
            />
            {errors.ivsa && <div style={errorMessageStyle}>{errors.ivsa}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Parejas"
              value={newPatientHistory.parejas}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  parejas: e.target.value,
                })
              }
            />
            {errors.parejas && <div style={errorMessageStyle}>{errors.parejas}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="G"
              value={newPatientHistory.g}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, g: e.target.value })
              }
            />
            {errors.g && <div style={errorMessageStyle}>{errors.g}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="P"
              value={newPatientHistory.p}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, p: e.target.value })
              }
            />
            {errors.p && <div style={errorMessageStyle}>{errors.p}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="A"
              value={newPatientHistory.a}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, a: e.target.value })
              }
            />
            {errors.a && <div style={errorMessageStyle}>{errors.a}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="C"
              value={newPatientHistory.c}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, c: e.target.value })
              }
            />
            {errors.c && <div style={errorMessageStyle}>{errors.c}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="MPF"
              value={newPatientHistory.mpf}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, mpf: e.target.value })
              }
            />
            {errors.mpf && <div style={errorMessageStyle}>{errors.mpf}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="FUM"
              value={newPatientHistory.fum}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, fum: e.target.value })
              }
            />
            {errors.fum && <div style={errorMessageStyle}>{errors.fum}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="FPP"
              value={newPatientHistory.fpp}
              onChange={(e) =>
                setNewPatientHistory({ ...newPatientHistory, fpp: e.target.value })
              }
            />
            {errors.fpp && <div style={errorMessageStyle}>{errors.fpp}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Embarazo Ectópico"
              value={newPatientHistory.embarazoEctopico}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  embarazoEctopico: e.target.value,
                })
              }
            />
            {errors.embarazoEctopico && <div style={errorMessageStyle}>{errors.embarazoEctopico}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Cáncer Familiar"
              value={newPatientHistory.cancerFamiliar}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  cancerFamiliar: e.target.value,
                })
              }
            />
            {errors.cancerFamiliar && <div style={errorMessageStyle}>{errors.cancerFamiliar}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Dispareunia"
              value={newPatientHistory.dispareunia}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  dispareunia: e.target.value,
                })
              }
            />
            {errors.dispareunia && <div style={errorMessageStyle}>{errors.dispareunia}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Tratamiento Hormonal"
              value={newPatientHistory.tratamientoHormonal}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  tratamientoHormonal: e.target.value,
                })
              }
            />
            {errors.tratamientoHormonal && <div style={errorMessageStyle}>{errors.tratamientoHormonal}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Dismenorrea"
              value={newPatientHistory.dismenorrea}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  dismenorrea: e.target.value,
                })
              }
            />
            {errors.dismenorrea && <div style={errorMessageStyle}>{errors.dismenorrea}</div>}
          </Grid>
        </Grid>

        <Typography variant="h5" gutterBottom align="center" style={customTypographyH5StyleWithMargin}>
          Antecedentes Personales Patológicos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Enfermedades"
              style={customTextFieldStyle}
              value={newPatientHistory.enfermedades}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  enfermedades: e.target.value,
                })
              }
            >
              <MenuItem value=""><em>Seleccione</em></MenuItem>
              <MenuItem value="ninguno">Ninguno</MenuItem>
              <MenuItem value="presion alta">Presión alta</MenuItem>
              <MenuItem value="cardiopatias">Cardiopatías</MenuItem>
              <MenuItem value="enf hepatica">Enf. Hepática o Renal</MenuItem>
              <MenuItem value="diabetis">Diabetes</MenuItem>
              <MenuItem value="enfermedad pulmonar">Enfermedad Pulmonar</MenuItem>
              <MenuItem value="embolias">Embolias</MenuItem>
              <MenuItem value="endocrinopatias">Endocrinopatías</MenuItem>
              <MenuItem value="epilepsia">Epilepsia</MenuItem>
              <MenuItem value="f reumatica">F. Reumática</MenuItem>
              <MenuItem value="hemoglobinopatias">Hemoglobinopatías</MenuItem>
              <MenuItem value="hipertension">Hipertensión</MenuItem>
              <MenuItem value="infertilidad">Infertilidad</MenuItem>
              <MenuItem value="malformaciones congenitas">Malformaciones Congénitas</MenuItem>
              <MenuItem value="neoplasia intraepitelial cervical">Neoplasia Intraepitelial Cervical</MenuItem>
            </TextField>
            {errors.enfermedades && <div style={errorMessageStyle}>{errors.enfermedades}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Medicamentos"
              style={customTextFieldStyle}
              value={newPatientHistory.medicamentos}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  medicamentos: e.target.value,
                })
              }
            >
              <MenuItem value=""><em>Seleccione</em></MenuItem>
              <MenuItem value="ninguno">Ninguno</MenuItem>
              <MenuItem value="antidepresivos">Antidepresivos</MenuItem>
              <MenuItem value="barbituricos">Barbituricos</MenuItem>
              <MenuItem value="sedantes">Sedantes</MenuItem>
              <MenuItem value="anorexigenos">Anorexigenos</MenuItem>
              <MenuItem value="anticonceptivos">Anticonceptivos</MenuItem>
              <MenuItem value="anticoagulantes">Anticoagulantes</MenuItem>
              <MenuItem value="corticoesteroides">Corticoesteroides</MenuItem>
              <MenuItem value="digitalicos">Digitalicos</MenuItem>
              <MenuItem value="antihipertensivos">Antihipertensivos</MenuItem>
              <MenuItem value="diureticos">Diureticos</MenuItem>
              <MenuItem value="anticonvulsivantes">Anticonvulsivantes</MenuItem>
              <MenuItem value="hipoglucemiantes">Hipoglucemiantes</MenuItem>
              <MenuItem value="insulina">Insulina</MenuItem>
              <MenuItem value="otros">Otros</MenuItem>
            </TextField>
            {errors.medicamentos && <div style={errorMessageStyle}>{errors.medicamentos}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Adicciones"
              style={customTextFieldStyle}
              value={newPatientHistory.adicciones}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  adicciones: e.target.value,
                })
              }
            >
              <MenuItem value=""><em>Seleccione</em></MenuItem>
              <MenuItem value="ninguno">Ninguna</MenuItem>
              <MenuItem value="alcoholismo">Alcoholismo</MenuItem>
              <MenuItem value="tabaquismo">Tabaquismo</MenuItem>
            </TextField>
            {errors.adicciones && <div style={errorMessageStyle}>{errors.adicciones}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Alergias"
              value={newPatientHistory.alergias}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  alergias: e.target.value,
                })
              }
            />
            {errors.alergias && <div style={errorMessageStyle}>{errors.alergias}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Transfusiones"
              value={newPatientHistory.transfusiones}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  transfusiones: e.target.value,
                })
              }
            />
            {errors.transfusiones && <div style={errorMessageStyle}>{errors.transfusiones}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Quirúrgicos"
              value={newPatientHistory.quirurgicos}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  quirurgicos: e.target.value,
                })
              }
            />
            {errors.quirurgicos && <div style={errorMessageStyle}>{errors.quirurgicos}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Grupo Sanguíneo"
              style={customTextFieldStyle}
              value={newPatientHistory.grupoSanguineo}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  grupoSanguineo: e.target.value,
                })
              }
            >
              <MenuItem value=""><em>Seleccione</em></MenuItem>
              <MenuItem value="A+">A+</MenuItem>
              <MenuItem value="A-">A-</MenuItem>
              <MenuItem value="B+">B+</MenuItem>
              <MenuItem value="B-">B-</MenuItem>
              <MenuItem value="O+">O+</MenuItem>
              <MenuItem value="O-">O-</MenuItem>
              <MenuItem value="AB+">AB+</MenuItem>
              <MenuItem value="AB-">AB-</MenuItem>
              <MenuItem value="AA+">AA+</MenuItem>
              <MenuItem value="AA-">AA-</MenuItem>
              <MenuItem value="BB+">BB+</MenuItem>
              <MenuItem value="BB-">BB-</MenuItem>
            </TextField>
            {errors.grupoSanguineo && <div style={errorMessageStyle}>{errors.grupoSanguineo}</div>}
          </Grid>
        </Grid>
        <Typography variant="h5" gutterBottom align="center" style={customTypographyH5StyleWithMargin}>
          Antecedentes No Patológicos y Familiares Oncológicos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Antecedentes No Patológicos"
              value={newPatientHistory.antecedentesNoPatologicos}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  antecedentesNoPatologicos: e.target.value,
                })
              }
            />
            {errors.antecedentesNoPatologicos && <div style={errorMessageStyle}>{errors.antecedentesNoPatologicos}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Antecedentes Familiares Oncológicos"
              value={newPatientHistory.antecedesntesFamOncologicos}
              onChange={(e) =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  antecedesntesFamOncologicos: e.target.value,
                })
              }
            />
            {errors.antecedesntesFamOncologicos && <div style={errorMessageStyle}>{errors.antecedesntesFamOncologicos}</div>}
          </Grid>
        </Grid>
        <Typography variant="h5" gutterBottom align="center" style={customTypographyH5StyleWithMargin}>
          Registro de Embarazos Anteriores
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {newPatientHistory.pregnancies.map((pregnancy, index) => (
              <Box key={index} mb={2}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      label=""
                      type="date"
                      value={pregnancy.anoParto}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].anoParto = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Término"
                      style={customTextFieldStyle}
                      value={pregnancy.termino}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].termino = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value=""><em>Seleccione</em></MenuItem>
                      <MenuItem value="termino">Término</MenuItem>
                      <MenuItem value="pretermino">Pretermino</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Resolución"
                      style={customTextFieldStyle}
                      value={pregnancy.resolucion}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].resolucion = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value=""><em>Seleccione</em></MenuItem>
                      <MenuItem value="cesarea">Cesárea</MenuItem>
                      <MenuItem value="parto">Parto</MenuItem>
                      <MenuItem value="LUI">LUI</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Sexo"
                      style={customTextFieldStyle}
                      value={pregnancy.sexo}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].sexo = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value=""><em>Seleccione</em></MenuItem>
                      <MenuItem value="masculino">Masculino</MenuItem>
                      <MenuItem value="femenino">Femenino</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      label="Peso en KG"
                      type="text"
                      value={pregnancy.peso}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^\d*\.?\d*$/.test(value)) {
                          const updatedPregnancies = [...newPatientHistory.pregnancies];
                          updatedPregnancies[index].peso = value;
                          setNewPatientHistory({
                            ...newPatientHistory,
                            pregnancies: updatedPregnancies,
                          });
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Evolución"
                      style={customTextFieldStyle}
                      value={pregnancy.evolucion}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].evolucion = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value=""><em>Seleccione</em></MenuItem>
                      <MenuItem value="normal">Normal</MenuItem>
                      <MenuItem value="patologico">Patológico</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Alimentación"
                      style={customTextFieldStyle}
                      value={pregnancy.alimentacion}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].alimentacion = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value=""><em>Seleccione</em></MenuItem>
                      <MenuItem value="materna">Materna</MenuItem>
                      <MenuItem value="formula">Fórmula</MenuItem>
                    </TextField>                                    </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Comentarios"
                      value={pregnancy.comentarios}
                      onChange={(e) => {
                        const updatedPregnancies = [...newPatientHistory.pregnancies];
                        updatedPregnancies[index].comentarios = e.target.value;
                        setNewPatientHistory({
                          ...newPatientHistory,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    />
                  </Grid>
                </Grid>
                <ButtonDelete
                  onClick={() => removeRegistroEmbarazo(index)}
                >
                  Quitar Embarazo
                </ButtonDelete>
              </Box>
            ))}
            <ButtonAdd
              onClick={() =>
                setNewPatientHistory({
                  ...newPatientHistory,
                  pregnancies: [
                    ...newPatientHistory.pregnancies,
                    {
                      anoParto: "",
                      termino: "",
                      resolucion: "",
                      sexo: "",
                      peso: "",
                      evolucion: "",
                      alimentacion: "",
                      comentarios: "",
                    },
                  ],
                })
              }
            >
              Añadir Embarazo
            </ButtonAdd>
          </Grid>
        </Grid>

        <Box mt={4} display="flex" justifyContent="center">
          <ButtonPrimary
            onClick={handleCreatePatientHistory}
          >
            Crear Historial
          </ButtonPrimary>
        </Box>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
          <DialogTitle>Mensaje</DialogTitle>
          <DialogContent>
            <Typography>{dialogMessage}</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)} color="primary">Cerrar</Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </FixedBox>
  );
};

export default PatientHistoryList;