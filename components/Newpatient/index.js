import React, { useState } from "react";
import { createPatients } from "../../features/NewPatients/hooks/createPatients";
import Select from "react-select";
import { 
  Button, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogTitle, 
  TextField, 
  CircularProgress 
} from "@mui/material";
import { 
  ButtonStyle, 
  containerStyle, 
  ErrorMesages, 
  selectErrorStyle, 
  selectStyles 
} from "./style";
import { useRouter } from "next/router";

const PatientList = () => {
  const router = useRouter();
  const { patients, loading, error, createPatient, updatePatient } = createPatients();

  const [modalOpen, setModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({
    nombre: "",
    sexo: "",
    contacto: "",
    fecha_nacimiento: "",
    informacion_adicional: "",
    Edad: "",
  });
  const [errors, setErrors] = useState({});

  const handleCreatePatient = async () => {
    const newErrors = {};
    if (!newPatient.nombre) newErrors.nombre = "El nombre es requerido.";
    if (!newPatient.sexo) newErrors.sexo = "El sexo es requerido.";
    if (!newPatient.contacto) newErrors.contacto = "El contacto es requerido.";
    if (!newPatient.fecha_nacimiento) {
      newErrors.fecha_nacimiento = "La fecha de nacimiento es requerida.";
    } else {
      const inputDate = new Date(newPatient.fecha_nacimiento);
      const today = new Date();
      const age = today.getFullYear() - inputDate.getFullYear();
      const monthDifference = today.getMonth() - inputDate.getMonth();
      const dayDifference = today.getDate() - inputDate.getDate();

      let isUnderage = false;
      if (age < 15) {
        isUnderage = true;
      } else if (age === 15) {
        if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
          isUnderage = true;
        }
      }
      if (isUnderage) {
        newErrors.fecha_nacimiento = "Debe ser mayor de 15 años.";
      }
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      await createPatient(newPatient);
      setNewPatient({
        nombre: "",
        sexo: "",
        contacto: "",
        fecha_nacimiento: "",
        informacion_adicional: "",
        Edad: "",
      });
      setModalOpen(false);
      setErrors({});
      router.push("/patients");
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al crear el paciente");
    }
  };

  const sexoOptions = [{ value: "Femenino", label: "Femenino" }];

  return (
    <>
      <div style={containerStyle}>
        <Button variant="contained" style={ButtonStyle} onClick={() => setModalOpen(true)}>
          Añadir Nuevo Paciente
        </Button>
      </div>

      <Dialog open={modalOpen} onClose={() => setModalOpen(false)}>
        <DialogTitle>Añadir Nuevo Paciente</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nombre"
            fullWidth
            variant="outlined"
            value={newPatient.nombre}
            onChange={(e) => {
              const alphabeticValue = e.target.value.replace(/[^a-zA-Z\sáéíóúÁÉÍÓÚüÜñÑ]/g, "");
              setNewPatient({ ...newPatient, nombre: alphabeticValue });
              setErrors({ ...errors, nombre: "" });
            }}
            onInput={(e) => {
              e.target.value = e.target.value.replace(/[^a-zA-Z\sáéíóúÁÉÍÓÚüÜñÑ]/g, "");
            }}
            error={!!errors.nombre}
            helperText={errors.nombre}
          />

          <Select
            options={sexoOptions}
            value={sexoOptions.find((option) => option.value === newPatient.sexo)}
            onChange={(selectedOption) => {
              setNewPatient({ ...newPatient, sexo: selectedOption.value });
              setErrors({ ...errors, sexo: "" });
            }}
            placeholder="Selecciona Sexo"
            styles={errors.sexo ? selectErrorStyle : selectStyles}
            isSearchable
          />
          {errors.sexo && <p style={ErrorMesages}>{errors.sexo}</p>}

          <TextField
            margin="dense"
            label="Contacto"
            fullWidth
            variant="outlined"
            value={newPatient.contacto}
            onChange={(e) => {
              const numericValue = e.target.value.replace(/\D/g, "");
              setNewPatient({ ...newPatient, contacto: numericValue });
              setErrors({ ...errors, contacto: "" });
            }}
            onInput={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "");
            }}
            error={!!errors.contacto}
            helperText={errors.contacto}
          />

          <TextField
            margin="dense"
            label="Fecha de Nacimiento"
            type="date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={newPatient.fecha_nacimiento}
            onChange={(e) => {
              const inputDate = new Date(e.target.value);
              const today = new Date();
              let age = today.getFullYear() - inputDate.getFullYear();
              const monthDifference = today.getMonth() - inputDate.getMonth();
              const dayDifference = today.getDate() - inputDate.getDate();
              if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
                age--;
              }
              let isUnderage = age < 15;
              if (isUnderage) {
                setErrors({ ...errors, fecha_nacimiento: "Debe ser mayor de 15 años." });
              } else {
                setErrors({ ...errors, fecha_nacimiento: "" });
              }
              setNewPatient({ ...newPatient, fecha_nacimiento: e.target.value, Edad: age.toString() });
            }}
            error={!!errors.fecha_nacimiento}
            helperText={errors.fecha_nacimiento}
          />

          <TextField
            margin="dense"
            label="Edad"
            fullWidth
            variant="outlined"
            value={newPatient.Edad}
            InputLabelProps={{ shrink: true }}
            InputProps={{ readOnly: true }}
            disabled
          />

          <TextField
            margin="dense"
            label="Información Adicional"
            fullWidth
            variant="outlined"
            value={newPatient.informacion_adicional}
            onChange={(e) =>
              setNewPatient({ ...newPatient, informacion_adicional: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModalOpen(false)} color="secondary">
            Cancelar
          </Button>
          <Button onClick={handleCreatePatient} color="primary">
            {loading ? <CircularProgress size={24} /> : "Añadir"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PatientList;
