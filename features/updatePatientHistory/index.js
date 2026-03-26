import React, { useState, useEffect } from "react";
import { usePatientHistory } from "../Clinical History/hooks/usePatientHistory";
import {
  ButtonPrimary,
  ButtonAdd,
  ButtonDelete,
} from "../../utils/GlobalStyle";
import { useRouter } from "next/router";
import {
  TextField,
  Typography,
  Grid,
  Paper,
  MenuItem,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import {
  paperStyle,
  fixedBoxStyle,
  typographyStyle,
  typographyH5Style,
  errorMessageStyle,
  TextFieldStyle,
  typographyH5TopMarginStyle,
} from "./styled";


const UpdatePatientHistoryList = () => {
  const { patientHistory, updatePatientHistory, fetchPatientHistoryById } =
    usePatientHistory();

  const router = useRouter();
  const { id } = router.query;

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");

  const [patientHistoryData, setPatientHistoryData] = useState({
    id: "",
    patientId: id || "",
    menarca: "",
    ritmo: "",
    ivsa: "",
    parejas: "",
    g: "",
    p: "",
    a: "",
    c: "",
    mpf: "",
    fum: "",
    fpp: "",
    embarazoEctopico: "",
    cancerFamiliar: "",
    dispareunia: "",
    tratamientoHormonal: "",
    dismenorrea: "",
    enfermedades: "",
    medicamentos: "",
    adicciones: "",
    alergias: "",
    transfusiones: "",
    quirurgicos: "",
    grupoSanguineo: "",
    antecedentesNoPatologicos: "",
    antecedesntesFamOncologicos: "",
    pregnancies: [],
  });

  const [newPregnacy, setNewPregnacy] = useState({
    id: "",
    anoParto: "",
    termino: "",
    resolucion: "",
    sexo: "",
    peso: "",
    evolucion: "",
    alimentacion: "",
    comentarios: "",
  });

  const [errors, setErrors] = useState({});

  const Validacion = () => {
    const errors = {};
    const fieldsToValidate = [
      "menarca",
      "ritmo",
      "ivsa",
      "parejas",
      "g",
      "p",
      "a",
      "c",
      "mpf",
      "fum",
      "fpp",
      "embarazoEctopico",
      "cancerFamiliar",
      "dispareunia",
      "tratamientoHormonal",
      "dismenorrea",
      "enfermedades",
      "medicamentos",
      "adicciones",
      "alergias",
      "transfusiones",
      "quirurgicos",
      "grupoSanguineo",
      "antecedentesNoPatologicos",
      "antecedesntesFamOncologicos",
    ];

    fieldsToValidate.forEach((field) => {
      if (!patientHistoryData[field]?.trim()) {
        errors[field] = "El campo es requerido";
      }
    });
    return errors;
  };

  useEffect(() => {
    if (id) {
      fetchPatientHistoryById(id);
    }
  }, [id, fetchPatientHistoryById]);

  useEffect(() => {
    if (patientHistory) {
      setPatientHistoryData({
        id: patientHistory.id,
        patientId: patientHistory.patientId || "",
        menarca: patientHistory.menarca || "",
        ritmo: patientHistory.ritmo || "",
        ivsa: patientHistory.ivsa || "",
        parejas: patientHistory.parejas || "",
        g: patientHistory.g || "",
        p: patientHistory.p || "",
        a: patientHistory.a || "",
        c: patientHistory.c || "",
        mpf: patientHistory.mpf || "",
        fum: patientHistory.fum || "",
        fpp: patientHistory.fpp || "",
        embarazoEctopico: patientHistory.embarazoEctopico || "",
        cancerFamiliar: patientHistory.cancerFamiliar || "",
        dispareunia: patientHistory.dispareunia || "",
        tratamientoHormonal: patientHistory.tratamientoHormonal || "",
        dismenorrea: patientHistory.dismenorrea || "",
        enfermedades: patientHistory.enfermedades || "",
        medicamentos: patientHistory.medicamentos || "",
        adicciones: patientHistory.adicciones || "",
        alergias: patientHistory.alergias || "",
        transfusiones: patientHistory.transfusiones || "",
        quirurgicos: patientHistory.quirurgicos || "",
        grupoSanguineo: patientHistory.grupoSanguineo || "",
        antecedentesNoPatologicos:
          patientHistory.antecedentesNoPatologicos || "",
        antecedesntesFamOncologicos:
          patientHistory.antecedesntesFamOncologicos || "",
        pregnancies:
          patientHistory.pregnancies.map((pregnancy) => ({
            id: pregnancy.id,
            anoParto: pregnancy.anoParto || "",
            termino: pregnancy.termino || "",
            resolucion: pregnancy.resolucion || "",
            sexo: pregnancy.sexo || "",
            peso: pregnancy.peso || "",
            evolucion: pregnancy.evolucion || "",
            alimentacion: pregnancy.alimentacion || "",
            comentarios: pregnancy.comentarios || "",
          })) || [],
      });
    }
  }, [patientHistory]);

  const handleUpdatePatientHistory = async () => {
    const validationErrors = Validacion();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await updatePatientHistory(patientHistoryData);
      setDialogMessage("Historial Clínico Actualizado con Éxito");
      setDialogOpen(true);
      setTimeout(() => {
        router.back();
      }, 1500);
      setErrors({});
    } catch (error) {
      setDialogMessage("Error al actualizar el historial:", error);
      setDialogOpen(true);
    }
  };

  const handleHistoryChange = (e) => {
    const { name, value } = e.target;
    setPatientHistoryData({
      ...patientHistoryData,
      [name]: value,
    });
  };

  const handlePregnacyChange = (e) => {
    const { name, value } = e.target;
    setNewPregnacy((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const addPregnacy = () => {
    setPatientHistoryData((prevState) => ({
      ...prevState,
      pregnancies: [...prevState.pregnancies, newPregnacy],
    }));
    setNewPregnacy({
      anoParto: "",
      termino: "",
      resolucion: "",
      sexo: "",
      peso: "",
      evolucion: "",
      alimentacion: "",
      comentarios: "",
    });
  };

  const removeRegistroEmbarazo = (index) => {
    const updatedPregnancies = patientHistoryData.pregnancies.filter(
      (_, i) => i !== index
    );
    setPatientHistoryData({
      ...patientHistoryData,
      pregnancies: updatedPregnancies,
    });
  };

  return (
    <Box sx={fixedBoxStyle}>
      <Paper style={paperStyle}>
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          style={typographyStyle}
        >
          Actualizar Historial Clínico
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
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Menarca"
              name="menarca"
              value={patientHistoryData.menarca}
              onChange={handleHistoryChange}
            />
            {errors.menarca && (
              <div style={errorMessageStyle}>{errors.menarca}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Ritmo"
              name="ritmo"
              value={patientHistoryData.ritmo}
              onChange={handleHistoryChange}
            />
            {errors.ritmo && (
              <div style={errorMessageStyle}>{errors.ritmo}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="IVSA"
              name="ivsa"
              value={patientHistoryData.ivsa}
              onChange={handleHistoryChange}
            />
            {errors.ivsa && <div style={errorMessageStyle}>{errors.ivsa}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Parejas"
              name="parejas"
              value={patientHistoryData.parejas}
              onChange={handleHistoryChange}
            />
            {errors.parejas && (
              <div style={errorMessageStyle}>{errors.parejas}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="G"
              name="g"
              value={patientHistoryData.g}
              onChange={handleHistoryChange}
            />
            {errors.g && <div style={errorMessageStyle}>{errors.g}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="P"
              name="p"
              value={patientHistoryData.p}
              onChange={handleHistoryChange}
            />
            {errors.p && <div style={errorMessageStyle}>{errors.p}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="A"
              name="a"
              value={patientHistoryData.a}
              onChange={handleHistoryChange}
            />
            {errors.a && <div style={errorMessageStyle}>{errors.a}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="C"
              value={patientHistoryData.c}
              name="c"
              onChange={handleHistoryChange}
            />
            {errors.c && <div style={errorMessageStyle}>{errors.c}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="MPF"
              value={patientHistoryData.mpf}
              name="mpf"
              onChange={handleHistoryChange}
            />
            {errors.mpf && <div style={errorMessageStyle}>{errors.mpf}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="FUM"
              name="fum"
              value={patientHistoryData.fum}
              onChange={handleHistoryChange}
            />
            {errors.fum && <div style={errorMessageStyle}>{errors.fum}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="FPP"
              name="fpp"
              value={patientHistoryData.fpp}
              onChange={handleHistoryChange}
            />
            {errors.fpp && <div style={errorMessageStyle}>{errors.fpp}</div>}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Embarazo Ectópico"
              name="embarazoEctopico"
              value={patientHistoryData.embarazoEctopico}
              onChange={handleHistoryChange}
            />
            {errors.embarazoEctopico && (
              <div style={errorMessageStyle}>{errors.embarazoEctopico}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Cáncer Familiar"
              name="cancerFamiliar"
              value={patientHistoryData.cancerFamiliar}
              onChange={handleHistoryChange}
            />
            {errors.cancerFamiliar && (
              <div style={errorMessageStyle}>{errors.cancerFamiliar}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Dispareunia"
              name="dispareunia"
              value={patientHistoryData.dispareunia}
              onChange={handleHistoryChange}
            />
            {errors.dispareunia && (
              <div style={errorMessageStyle}>{errors.dispareunia}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Tratamiento Hormonal"
              name="tratamientoHormonal"
              value={patientHistoryData.tratamientoHormonal}
              onChange={handleHistoryChange}
            />
            {errors.tratamientoHormonal && (
              <div style={errorMessageStyle}>{errors.tratamientoHormonal}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Dismenorrea"
              name="dismenorrea"
              value={patientHistoryData.dismenorrea}
              onChange={handleHistoryChange}
            />
            {errors.dismenorrea && (
              <div style={errorMessageStyle}>{errors.dismenorrea}</div>
            )}
          </Grid>
        </Grid>

        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyH5TopMarginStyle}
        >
          Antecedentes Personales Patológicos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Enfermedades"
              name="enfermedades"
              style={TextFieldStyle}
              value={patientHistoryData.enfermedades}
              onChange={handleHistoryChange}
            >
              <MenuItem value="">
                <em>Seleccione</em>
              </MenuItem>
              <MenuItem value="ninguno">Ninguno</MenuItem>
              <MenuItem value="presion alta">Presión alta</MenuItem>
              <MenuItem value="cardiopatias">Cardiopatías</MenuItem>
              <MenuItem value="enf hepatica">Enf. Hepática o Renal</MenuItem>
              <MenuItem value="diabetis">Diabetes</MenuItem>
              <MenuItem value="enfermedad pulmonar">
                Enfermedad Pulmonar
              </MenuItem>
              <MenuItem value="embolias">Embolias</MenuItem>
              <MenuItem value="endocrinopatias">Endocrinopatías</MenuItem>
              <MenuItem value="epilepsia">Epilepsia</MenuItem>
              <MenuItem value="f reumatica">F. Reumática</MenuItem>
              <MenuItem value="hemoglobinopatias">Hemoglobinopatías</MenuItem>
              <MenuItem value="hipertension">Hipertensión</MenuItem>
              <MenuItem value="infertilidad">Infertilidad</MenuItem>
              <MenuItem value="malformaciones congenitas">
                Malformaciones Congénitas
              </MenuItem>
              <MenuItem value="neoplasia intraepitelial cervical">
                Neoplasia Intraepitelial Cervical
              </MenuItem>
            </TextField>
            {errors.enfermedades && (
              <div style={errorMessageStyle}>{errors.enfermedades}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Medicamentos"
              name="medicamentos"
              style={TextFieldStyle}
              value={patientHistoryData.medicamentos}
              onChange={handleHistoryChange}
            >
              <MenuItem value="">
                <em>Seleccione</em>
              </MenuItem>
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
            {errors.medicamentos && (
              <div style={errorMessageStyle}>{errors.medicamentos}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Adicciones"
              name="adicciones"
              style={TextFieldStyle}
              value={patientHistoryData.adicciones}
              onChange={handleHistoryChange}
            >
              <MenuItem value="">
                <em>Seleccione</em>
              </MenuItem>
              <MenuItem value="ninguno">Ninguna</MenuItem>
              <MenuItem value="alcoholismo">Alcoholismo</MenuItem>
              <MenuItem value="tabaquismo">Tabaquismo</MenuItem>
            </TextField>
            {errors.adicciones && (
              <div style={errorMessageStyle}>{errors.adicciones}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Alergias"
              name="alergias"
              value={patientHistoryData.alergias}
              onChange={handleHistoryChange}
            />
            {errors.alergias && (
              <div style={errorMessageStyle}>{errors.alergias}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Transfusiones"
              name="transfusiones"
              value={patientHistoryData.transfusiones}
              onChange={handleHistoryChange}
            />
            {errors.transfusiones && (
              <div style={errorMessageStyle}>{errors.transfusiones}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              label="Quirúrgicos"
              name="quirurgicos"
              value={patientHistoryData.quirurgicos}
              onChange={handleHistoryChange}
            />
            {errors.quirurgicos && (
              <div style={errorMessageStyle}>{errors.quirurgicos}</div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              select
              label="Grupo Sanguíneo"
              name="grupoSanguineo"
              style={TextFieldStyle}
              value={patientHistoryData.grupoSanguineo}
              onChange={handleHistoryChange}
            >
              <MenuItem value="">
                <em>Seleccione</em>
              </MenuItem>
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
            {errors.grupoSanguineo && (
              <div style={errorMessageStyle}>{errors.grupoSanguineo}</div>
            )}
          </Grid>
        </Grid>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyH5TopMarginStyle}
        >
          Antecedentes No Patológicos y Familiares Oncológicos
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Antecedentes No Patológicos"
              name="antecedentesNoPatologicos"
              value={patientHistoryData.antecedentesNoPatologicos}
              onChange={handleHistoryChange}
            />
            {errors.antecedentesNoPatologicos && (
              <div style={errorMessageStyle}>
                {errors.antecedentesNoPatologicos}
              </div>
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Antecedentes Familiares Oncológicos"
              name="antecedesntesFamOncologicos"
              value={patientHistoryData.antecedesntesFamOncologicos}
              onChange={handleHistoryChange}
            />
            {errors.antecedesntesFamOncologicos && (
              <div style={errorMessageStyle}>
                {errors.antecedesntesFamOncologicos}
              </div>
            )}
          </Grid>
        </Grid>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          style={typographyH5TopMarginStyle}
        >
          Registro de Embarazos Anteriores
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {patientHistoryData.pregnancies.map((pregnancy, index) => (
              <Box key={index} mb={2}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      label=""
                      type="date"
                      value={pregnancy.anoParto}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].anoParto = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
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
                      style={TextFieldStyle}
                      value={pregnancy.termino}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].termino = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value="">
                        <em>Seleccione</em>
                      </MenuItem>
                      <MenuItem value="termino">Término</MenuItem>
                      <MenuItem value="pretermino">Pretermino</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Resolución"
                      style={TextFieldStyle}
                      value={pregnancy.resolucion}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].resolucion = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value="">
                        <em>Seleccione</em>
                      </MenuItem>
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
                      style={TextFieldStyle}
                      value={pregnancy.sexo}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].sexo = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value="">
                        <em>Seleccione</em>
                      </MenuItem>
                      <MenuItem value="masculino">Masculino</MenuItem>
                      <MenuItem value="femenino">Femenino</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      label="Peso en KG"
                      type="number"
                      value={pregnancy.peso}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].peso = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Evolución"
                      style={TextFieldStyle}
                      value={pregnancy.evolucion}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].evolucion = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value="">
                        <em>Seleccione</em>
                      </MenuItem>
                      <MenuItem value="normal">Normal</MenuItem>
                      <MenuItem value="anormal">Anormal</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={2}>
                    <TextField
                      fullWidth
                      select
                      label="Alimentación"
                      style={TextFieldStyle}
                      value={pregnancy.alimentacion}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].alimentacion = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    >
                      <MenuItem value="">
                        <em>Seleccione</em>
                      </MenuItem>
                      <MenuItem value="materna">Materna</MenuItem>
                      <MenuItem value="formula">Fórmula</MenuItem>
                    </TextField>{" "}
                  </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Comentarios"
                      value={pregnancy.comentarios}
                      onChange={(e) => {
                        const updatedPregnancies = [
                          ...patientHistoryData.pregnancies,
                        ];
                        updatedPregnancies[index].comentarios = e.target.value;
                        setPatientHistoryData({
                          ...patientHistoryData,
                          pregnancies: updatedPregnancies,
                        });
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <ButtonDelete onClick={() => removeRegistroEmbarazo(index)}>
                      Eliminar
                    </ButtonDelete>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Grid>
          <Grid item xs={12}>
            <ButtonAdd onClick={addPregnacy}>Agregar Embarazo</ButtonAdd>
          </Grid>
        </Grid>
        <Box mt={4} display="flex" justifyContent="center">
          <ButtonPrimary onClick={handleUpdatePatientHistory}>
            Actualizar Historial
          </ButtonPrimary>
        </Box>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
          <DialogTitle>Mensaje</DialogTitle>
          <DialogContent>
            <Typography>{dialogMessage}</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)} color="primary">
              Cerrar
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
};

export default UpdatePatientHistoryList;
