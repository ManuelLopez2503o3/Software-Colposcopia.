import React, { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Snackbar } from "@mui/material";

const PatientList = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [newLicense, setNewLicense] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    Telefono: "",
    Licencia: "",
  });
  const [licenses, setLicenses] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const handleCreateLicense = async () => {
    if (licenses.includes(newLicense.Licencia)) {
      setSnackbarOpen(true);
      return;
    }
    setLicenses([...licenses, newLicense.Licencia])
    setNewLicense({ nombre: "", apellido: "", correo: "", Telefono: "", Licencia: "" });
    setModalOpen(false);
  };

  const handleClearFields = () => {
    setNewLicense({ nombre: "", apellido: "", correo: "", Telefono: "", Licencia: "" });
  };

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        onClick={() => setModalOpen(true)}
      >
        Activar Licencia
      </Button>
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)}>
        <DialogTitle>Activación del Producto</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nombre"
            fullWidth
            variant="outlined"
            value={newLicense.nombre}
            onChange={(e) =>
              setNewLicense({ ...newLicense, nombre: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="Apellido"
            fullWidth
            variant="outlined"
            value={newLicense.apellido}
            onChange={(e) =>
              setNewLicense({ ...newLicense, apellido: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="Correo"
            fullWidth
            variant="outlined"
            value={newLicense.correo}
            onChange={(e) =>
              setNewLicense({ ...newLicense, correo: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="Telefono"
            fullWidth
            variant="outlined"
            value={newLicense.Telefono}
            onChange={(e) =>
              setNewLicense({
                ...newLicense,
                Telefono: e.target.value,
              })
            }
          />
          <TextField
            margin="dense"
            label="Licencia"
            fullWidth
            variant="outlined"
            value={newLicense.Licencia}
            onChange={(e) =>
              setNewLicense({
                ...newLicense,
                Licencia: e.target.value,
              })
            }
          />
        </DialogContent>
        <DialogActions>
        <Button onClick={handleClearFields} color="secondary">
            Borrar
          </Button>
          <Button onClick={handleCreateLicense} color="primary">
            Activar Licencia
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
        message="La licencia ya existe."
        autoHideDuration={3000}
      />
    </>
  );
};

export default PatientList;
