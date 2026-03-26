import React, { useState } from "react";
import { loading, createPatients } from "./hooks/createPatients";
import axios from "axios";
import TableGeneral from "../../components/TableGeneral";
import Filter from "../../components/InformationFilters";
import { useFilters } from "../../components/InformationFilters/filterContext";
import SearchBar from "../../components/SearchBar";
import PatientDrawer from "../../components/PatientDrawer";
import Select from "react-select";
import { StyledFont, ButtonAdd, ButtonDelete, ButtonSecondary, ButtonUpdate } from "../../utils/GlobalStyle";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, CircularProgress, Snackbar } from "@mui/material";
import PersonIcon from "@mui/icons-material/Group";
import { useRouter } from "next/router";
import Loader from "../../components/Loader";
import { errorMessageStyle, containerStyle, marginAuto, columnFlexContainer, headingStyle, paragraphStyle, PersonIconStyle, buttonAddStyle, spanStyle, spanStyle2, getSelectStyles, SelectStyle, DialogStyle, DialogTittleStyle, DialogContentStyle, confirmationTextStyle, DialogActionsStyle, ButtonSecondaryStyle, } from "./styled";

const PatientList = () => {
  const router = useRouter();
  const { patients, patient, createPatient, updatePatient, deletePatient } = createPatients();
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [studyInfo, setStudyInfo] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ nombre: "", sexo: "", contacto: "", fecha_nacimiento: "", informacion_adicional: "" });
  const [errors, setErrors] = useState({});
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState(null);
  const [displayLoader, setDisplayLoader] = useState(false);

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
    setDisplayLoader(true);

    try {
      await createPatient(newPatient);
      setTimeout(() => {
        setDisplayLoader(false);
      }, 500);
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
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al crear el paciente");
      setDisplayLoader(false);
    }
  };

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedPatient(null);
  };

  const [updatedPatient, setUpdatedPatient] = useState({
    id: "",
    nombre: "",
    sexo: "",
    contacto: "",
    fecha_nacimiento: "",
    informacion_adicional: "",
    Edad: "",
  });

  const [updateModalOpen, setUpdateModalOpen] = useState(false);

  const handleOpenUpdateModal = (patientId) => {
    const patientToUpdate = patients.find((p) => p.id === patientId);
    if (patientToUpdate) {
      setUpdatedPatient({ ...patientToUpdate });
      setUpdateModalOpen(true);
    }
  };

  const handleUpdatePatient = async () => {
    const newErrors = {};
    if (!updatedPatient.nombre) newErrors.nombre = "El nombre es requerido.";
    if (!updatedPatient.sexo) newErrors.sexo = "El sexo es requerido.";
    if (!updatedPatient.contacto) newErrors.contacto = "El contacto es requerido.";
    if (!updatedPatient.fecha_nacimiento)
      newErrors.fecha_nacimiento = "La fecha de nacimiento es requerida.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    setDisplayLoader(true);

    if (updatedPatient.id) {
      try {
        await updatePatient(updatedPatient.id, updatedPatient);
        setTimeout(() => {
          setDisplayLoader(false);
        }, 500);
        setUpdateModalOpen(false);
      } catch (error) {
        console.error("Error actualizando paciente", error);
      }
    } else {
      console.log("ID de paciente no proporcionado");
      setDisplayLoader(false);
    }
  };

  const { filters } = useFilters();

  const filterOptions = [
    {
      key: "sexo",
      label: "Sexo",
      values: [...new Set(Array.isArray(patients) ? patients.map((patient) => patient.sexo) : [])],

    },
    {
      key: "fecha_nacimiento",
      label: "Fecha de Nacimiento",
      values: [...new Set(patients.map((patient) => patient.fecha_nacimiento))],
    },
  ];

  const filteredPatients = patients.filter((patient) => {
    const sexMatch = filters.sexo ? patient.sexo === filters.sexo : true;

    const birthDateMatch = (() => {
      const startDate = filters.fecha_nacimiento_start
        ? new Date(filters.fecha_nacimiento_start)
        : null;
      const endDate = filters.fecha_nacimiento_end
        ? new Date(filters.fecha_nacimiento_end)
        : null;
      const patientDate = new Date(patient.fecha_nacimiento);

      if (startDate && endDate) {
        return patientDate >= startDate && patientDate <= endDate;
      } else if (startDate) {
        return patientDate >= startDate;
      } else if (endDate) {
        return patientDate <= endDate;
      } else {
        return true;
      }
    })();

    const searchMatch = patient.nombre
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return sexMatch && birthDateMatch && searchMatch;
  });
  const createStudy = async (patient) => {
    if (patient && patient.id) {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.post('/api/study', {
          patientId: patient.id,
        });

        setStudyInfo((prevState) => (Array.isArray(prevState) ? [...prevState, response.data] : [response.data]));

        router.push(`/Study?id=${patient.id}&nombre=${patient.nombre}`);
      } catch (error) {
        console.error("Error creating study:", error);
        setError("Hubo un error al crear el estudio.");
      } finally {
        setLoading(false);
      }
    } else {
      console.error("No se proporcionó un paciente válido.");
    }
  };

  const tableHeads = [
    "Nombre",
    "Sexo",
    "Contacto",
    "Fecha Nacimiento",
    "Edad",
    "Información Adicional",
  ];

  const tableData = filteredPatients.map((patient) => [
    patient.nombre,
    patient.sexo,
    patient.contacto,
    patient.fecha_nacimiento,
    patient.Edad,
    patient.informacion_adicional,
  ]);

  const tableActions = [
    {
      label: "Actualizar",
      onClick: (row) => {
        const patient = filteredPatients.find(
          (p) => p.nombre === row[0].props.children
        );
        handleOpenUpdateModal(patient.id);
      },
    },
    {
      label: "Eliminar",
      onClick: (row) => {
        const patient = filteredPatients.find(
          (p) => p.nombre === row[0].props.children
        );
        handleDeletePatient(patient);
      },
    },
    {
      label: "Nuevo estudio",
      onClick: (row) => {
        const patient = filteredPatients.find(
          (p) => p.nombre === row[0].props.children
        );
        if (patient) {
          createStudy(patient);
        } else {
          console.error("Paciente no encontrado.");
        }
      },
    },
  ];

  const sexoOptions = [
    { value: "Femenino", label: "Femenino" },
  ];
  const handleDeletePatient = async (patient) => {
    const hasHistoryOrAppointmentOrStudy = await checkPatientAssociations(
      patient.id
    );

    if (hasHistoryOrAppointmentOrStudy) {
      setSnackbarMessage(
        `No se puede eliminar al paciente porque tiene un historial clínico, una cita o un estudio asociado.`
      );
      setSnackbarOpen(true);
    } else {
      setPatientToDelete(patient);
      setDeleteConfirmationOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const checkPatientAssociations = async (patientId) => {
    try {
      const response = await fetch(`/api/patient?patientId=${patientId}`);
      const data = await response.json();
      return data.hasAssociations;
    } catch (error) {
      console.error("Error al verificar asociaciones del paciente", error);
      return false;
    }
  };

  const confirmDelete = async () => {
    if (patientToDelete) {
      try {
        await deletePatient(patientToDelete.id);
        setPatientToDelete(null);
        setSnackbarMessage("Paciente eliminado exitosamente.");
        setSnackbarOpen(true);
      } catch (error) {
        console.error("Error eliminando paciente", error);
      }
    }
    setDeleteConfirmationOpen(false);
  };

  return (
    <div style={containerStyle}>
      <StyledFont>
        <>
          <div style={marginAuto}>
            {displayLoader && <Loader />}
            {error && <p>{error}</p>}
            <Filter filterOptions={filterOptions} />
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ButtonAdd
              style={buttonAddStyle}
              onClick={() => setModalOpen(true)}
            >
              Añadir Nuevo Paciente
            </ButtonAdd>

            <div style={columnFlexContainer}>
              <h1 style={headingStyle}>
                <p style={paragraphStyle}>
                  <PersonIcon
                    style={PersonIconStyle}
                  />
                  Pacientes (
                  <span style={spanStyle}>
                    {filteredPatients.length}
                  </span>
                  )
                </p>
              </h1>

              <TableGeneral
                data={filteredPatients.map((patient) => [
                  <span
                    key={patient.id}
                    style={spanStyle2}
                    onClick={() => handlePatientClick(patient)}
                  >
                    {patient.nombre}
                  </span>,
                  patient.sexo,
                  patient.contacto,
                  patient.fecha_nacimiento,
                  patient.Edad,
                  patient.informacion_adicional,
                ])}
                heads={tableHeads}
                actions={tableActions}
              />
            </div>
          </div>

          <PatientDrawer
            open={drawerOpen}
            handleClose={handleCloseDrawer}
            patient={selectedPatient}
          />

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
                  const alphabeticValue = e.target.value.replace(
                    /[^a-zA-Z\sáéíóúÁÉÍÓÚüÜñÑ]/g,
                    ""
                  );
                  setNewPatient({ ...newPatient, nombre: alphabeticValue });
                  setErrors({ ...errors, nombre: "" });
                }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(
                    /[^a-zA-Z\sáéíóúÁÉÍÓÚüÜñÑ]/g,
                    ""
                  );
                }}
                error={!!errors.nombre}
                helperText={errors.nombre}
              />
              <Select
                options={sexoOptions}
                value={sexoOptions.find(
                  (option) => option.value === newPatient.sexo
                )}
                onChange={(selectedOption) => {
                  setNewPatient({ ...newPatient, sexo: selectedOption.value });
                  setErrors({ ...errors, sexo: "" });
                }}
                placeholder="Selecciona Sexo"
                styles={getSelectStyles(errors)}
                isSearchable
                fullWidth
              />
              {errors.sexo && <p style={errorMessageStyle}>{errors.sexo}</p>}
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
                    setErrors({
                      ...errors,
                      fecha_nacimiento: "Debe ser mayor de 15 años.",
                    });
                  } else {
                    setErrors({
                      ...errors,
                      fecha_nacimiento: "",
                    });
                  }

                  setNewPatient({
                    ...newPatient,
                    fecha_nacimiento: e.target.value,
                    Edad: age.toString(),
                  });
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
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  readOnly: true,
                }}
                disabled
              />
              <TextField
                margin="dense"
                label="Información Adicional"
                fullWidth
                variant="outlined"
                value={newPatient.informacion_adicional}
                onChange={(e) =>
                  setNewPatient({
                    ...newPatient,
                    informacion_adicional: e.target.value,
                  })
                }
              />
            </DialogContent>
            <DialogActions>
              <ButtonSecondary onClick={() => setModalOpen(false)}>
                Cancelar
              </ButtonSecondary>
              <ButtonAdd onClick={handleCreatePatient}>
                {loading ? <CircularProgress size={24} /> : "Añadir"}
              </ButtonAdd>
            </DialogActions>
          </Dialog>

          <Dialog
            open={updateModalOpen}
            onClose={() => setUpdateModalOpen(false)}
          >
            <DialogTitle>Actualizar Paciente</DialogTitle>
            <DialogContent>
              <TextField
                margin="dense"
                label="Nombre"
                fullWidth
                variant="outlined"
                value={updatedPatient.nombre}
                onChange={(e) => {
                  const alphabeticValue = e.target.value.replace(
                    /[^a-zA-Z\sáéíóúÁÉÍÓÚüÜñÑ]/g,
                    ""
                  );
                  setUpdatedPatient({
                    ...updatedPatient,
                    nombre: alphabeticValue,
                  });
                }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(
                    /[^a-zA-Z\sáéíóúÁÉÍÓÚüÜñÑ]/g,
                    ""
                  );
                }}
                error={!!errors.nombre}
                helperText={errors.nombre}
              />
              <Select
                options={sexoOptions}
                value={sexoOptions.find(
                  (option) => option.value === updatedPatient.sexo
                )}
                onChange={(selectedOption) =>
                  setUpdatedPatient({
                    ...updatedPatient,
                    sexo: selectedOption.value,
                  })
                }
                placeholder="Selecciona Sexo"
                styles={{ SelectStyle }}
                error={!!errors.sexo}
                helperText={errors.sexo}
              />
              <TextField
                margin="dense"
                label="Contacto"
                fullWidth
                variant="outlined"
                value={updatedPatient.contacto}
                onChange={(e) => {
                  const numericValue = e.target.value.replace(/\D/g, "");
                  setUpdatedPatient({
                    ...updatedPatient,
                    contacto: numericValue,
                  });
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
                value={updatedPatient.fecha_nacimiento}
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
                    setErrors({
                      ...errors,
                      fecha_nacimiento: "Debe ser mayor de 15 años.",
                    });
                  } else {
                    setErrors({
                      ...errors,
                      fecha_nacimiento: "",
                    });
                  }

                  setUpdatedPatient({
                    ...updatedPatient,
                    fecha_nacimiento: e.target.value,
                    Edad: age.toString(),
                  });
                }}
                error={!!errors.fecha_nacimiento}
                helperText={errors.fecha_nacimiento}
              />
              <TextField
                margin="dense"
                label="Edad"
                fullWidth
                variant="outlined"
                value={updatedPatient.Edad}
                InputProps={{
                  readOnly: true,
                }}
              />
              <TextField
                margin="dense"
                label="Información Adicional"
                fullWidth
                variant="outlined"
                value={updatedPatient.informacion_adicional}
                onChange={(e) =>
                  setUpdatedPatient({
                    ...updatedPatient,
                    informacion_adicional: e.target.value,
                  })
                }
              />
            </DialogContent>
            <DialogActions>
              <ButtonSecondary onClick={() => setUpdateModalOpen(false)}>
                Cancelar
              </ButtonSecondary>
              <ButtonUpdate onClick={handleUpdatePatient} color="primary">
                Actualizar
              </ButtonUpdate>
            </DialogActions>
          </Dialog>
          <Dialog
            open={deleteConfirmationOpen}
            onClose={() => setDeleteConfirmationOpen(false)}
            PaperProps={{ style: { DialogStyle }, }}
          >
            <DialogTitle style={DialogTittleStyle}>
              Confirmar Eliminación
            </DialogTitle>
            <DialogContent style={DialogContentStyle}>
              <p style={confirmationTextStyle}>
                ¿Está seguro de eliminar a{" "}
                <strong>{patientToDelete ? patientToDelete.nombre : ""}</strong>
                ?
              </p>
            </DialogContent>
            <DialogActions style={DialogActionsStyle}>
              <ButtonSecondary
                onClick={() => setDeleteConfirmationOpen(false)}
                style={ButtonSecondaryStyle}
              >
                Cancelar
              </ButtonSecondary>
              <ButtonDelete onClick={confirmDelete}>Eliminar</ButtonDelete>
            </DialogActions>
          </Dialog>
          <Snackbar
            open={snackbarOpen}
            onClose={handleCloseSnackbar}
            message={snackbarMessage}
            autoHideDuration={6000}
          />
        </>
      </StyledFont>
    </div>
  );
};

export default PatientList;