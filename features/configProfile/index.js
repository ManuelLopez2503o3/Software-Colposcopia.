import React, { useState , useEffect} from 'react'; 
import { Box, Button,FormControl, TextField, Grid, Typography, Snackbar, Alert,InputLabel, Select, MenuItem, FormHelperText  } from '@mui/material';
import { ConfiStyled, imagePreviewStyle } from './Styled';
import { useClinicReport } from './hooks/useClinicReport';
import { customBoxStyle, customGridStyle, customGridItemStyle } from './Styled';
import { useRouter } from 'next/router';


const PersonalizarReporteForm = () => {
  const router = useRouter();
  const { clinics, createClinic, updatedClinic,deleteClinic } = useClinicReport();

  const [formData, setFormData] = useState({
    clinica: '',
    direccion: '',
    responsable: '',
    cedula: '',
    contacto: '',
    horarioEntrada: '',
    horarioCierre: '',
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [editingClinicId, setEditingClinicId] = useState(null);
  const [isEditing, setIsEditing] = useState(false); 
  const [openAlert, setOpenAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');


  const isClinicCreated = clinics.length > 0;

  useEffect(() => {
    if (isClinicCreated && !isEditing) {
      const clinic = clinics[0]; 
      setFormData({
        clinica: clinic.clinica,
        direccion: clinic.direccion,
        responsable: clinic.responsable,
        cedula: clinic.cedula,
        contacto: clinic.contacto,
        horarioEntrada: clinic.horarioEntrada || "",
        horarioCierre: clinic.horarioCierre || "",
        image: clinic.image,
      });
      setImagePreview(clinic.image?.filePath || null);
      setEditingClinicId(clinic.id);
      
    }
  }, [clinics]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    let updatedValue = value;
    let errorMessage = '';

    if (name === 'responsable') {
      if (!/^[a-zA-ZÀ-ÿ\s]*$/.test(value)) {
        errorMessage = 'Solo se permiten letras y espacios';
      }
      updatedValue = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
    }

    if (name === 'contacto') {
      if (!/^\d*$/.test(value)) {
        errorMessage = 'Solo se permiten números';
      }
      updatedValue = value.replace(/\D/g, '');
    }

    setFormData({ ...formData, [name]: updatedValue });
    setErrors({ ...errors, [name]: errorMessage });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let formErrors = {};
    if (formData.clinica.trim() === '') formErrors.clinica = 'El nombre de la clínica es requerido';
    if (formData.direccion.trim() === '') formErrors.direccion = 'El domicilio es requerido';
    if (formData.responsable.trim() === '') formErrors.responsable = 'El nombre del responsable es requerido';
    if (formData.cedula.trim() === '') formErrors.cedula = 'La cédula es requerida';
    if (formData.contacto.trim() === '') formErrors.contacto = 'El contacto es requerido';
    if (!formData.image && !editingClinicId) formErrors.image = 'La imagen es requerida';

    setErrors(formErrors);
    const isValid = Object.values(formErrors).every((error) => error === '');

    if (!isValid) {
      alert('Por favor, completa todos los campos correctamente.');
      return;
    }

    const newClinic = {
      clinica: formData.clinica,
      direccion: formData.direccion,
      responsable: formData.responsable,
      cedula: formData.cedula,
      contacto: formData.contacto,
      horarioEntrada: formData.horarioEntrada,
      horarioCierre: formData.horarioCierre,
      image: formData.image,
    };

    if (editingClinicId) {
      const existingImageId = clinics.find(c => c.id === editingClinicId)?.image?.id;
      await updatedClinic(editingClinicId, {
        ...newClinic,
        imageId: existingImageId,
      });

      setAlertMessage('Clínica actualizada correctamente');
      setIsEditing(false);
      setTimeout(() => {
        router.push('/patients');
      }, 1000); 
    } else {
      if (clinics.length === 0) {
        await createClinic(newClinic);
        setAlertMessage('Clínica creada correctamente');
        setIsEditing(false);
        setTimeout(() => {
          router.push('/patients');
        }, 1000);
      } else {
        alert('Ya existe una clínica en la base de datos. Solo se puede editar.');
        return;
      }

    }

    setOpenAlert(true);
    setFormData({ clinica: '', direccion: '', responsable: '', cedula: '', contacto: '', horarioEntrada: '', horarioCierre: '', image: null });
    setImagePreview(null);
  };

  const handleEdit = (clinic) => {
    setFormData({
      clinica: clinic.clinica,
      direccion: clinic.direccion,
      responsable: clinic.responsable,
      cedula: clinic.cedula,
      contacto: clinic.contacto,
      horarioEntrada: clinic.horarioEntrada,
      horarioCierre: clinic.horarioCierre,
      image: null,
    });
    setImagePreview(clinic.image?.filePath || null);
    setEditingClinicId(clinic.id);
    setIsEditing(true); 
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
  };

  return (
    <Box sx={customBoxStyle}>
      <ConfiStyled>
      <Grid container spacing={3} sx={customGridStyle}>
          <Grid item xs={12} md={8}>
            <form onSubmit={handleSubmit}>
              <Typography variant="h4" className="titulo">Personalizar Reporte</Typography>

              <TextField
                label="Nombre de la Clínica"
                name="clinica"
                value={formData.clinica}
                onChange={handleChange}
                error={!!errors.clinica}
                helperText={errors.clinica}
                fullWidth
                required
                margin="normal"
                disabled={isClinicCreated && !isEditing} 
              />

              <TextField
                label="Domicilio"
                name="direccion"
                value={formData.direccion}
                onChange={handleChange}
                error={!!errors.direccion}
                helperText={errors.direccion}
                fullWidth
                required
                margin="normal"
                disabled={isClinicCreated && !isEditing} 
              />

              <TextField
                label="Nombre del Responsable"
                name="responsable"
                value={formData.responsable}
                onChange={handleChange}
                error={!!errors.responsable}
                helperText={errors.responsable}
                fullWidth
                required
                margin="normal"
                disabled={isClinicCreated && !isEditing} 
              />

              <TextField
                label="Cédula"
                name="cedula"
                value={formData.cedula}
                onChange={handleChange}
                error={!!errors.cedula}
                helperText={errors.cedula}
                fullWidth
                required
                margin="normal"
                disabled={isClinicCreated && !isEditing} 
              />
               <TextField
                label="Contacto"
                name="contacto"
                value={formData.contacto}
                onChange={handleChange}
                error={!!errors.contacto}
                helperText={errors.contacto}
                fullWidth
                required
                margin="normal"
                disabled={isClinicCreated && !isEditing}
              />
               <FormControl fullWidth margin="normal" >
                <TextField
                  id="horarioEntrada"
                  label="Horario de Entrada"
                  type="time"
                  name="horarioEntrada"
                  value={formData.horarioEntrada}
                  onChange={handleChange}
                  InputLabelProps={{
                    shrink: true, 
                  }}
                  inputProps={{
                    step: 300, 
                  }}
                  disabled={isClinicCreated && !isEditing}
                />
              </FormControl>

              <FormControl fullWidth margin="normal" >
                <TextField
                  id="horarioCierre"
                  label="Horario de Cierre"
                  type="time"
                  name="horarioCierre"
                  value={formData.horarioCierre}
                  onChange={handleChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  inputProps={{
                    step: 300,
                  }}
                  disabled={isClinicCreated && !isEditing}
                />
              </FormControl>



              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                sx={{ mt: 2 }} 
                disabled={isClinicCreated && !isEditing} 
              >
                {editingClinicId ? 'Actualizar Clínica' : 'Crear Clínica'}
              </Button>
            </form>
          </Grid>

          <Grid item xs={12} md={4} sx={customGridItemStyle}>
            <Button variant="contained" component="label" sx={{ mt: 2 }}>
              Subir Imagen
              <input type="file" hidden accept="image/*" onChange={handleImageChange} />
            </Button>
            {imagePreview && (
              <img src={imagePreview} alt="Imagen previa" style={imagePreviewStyle} />
            )}
            <Grid container spacing={1} sx={{ marginTop: 2 }}>
              {clinics.map((clinic) => (
                <Grid item xs={12} key={clinic.id}>
                  <Button variant="outlined" onClick={() => handleEdit(clinic)} sx={{ mr: 1 }}>
                    Editar
                  </Button>
            {/*<Button variant="outlined" color="error" onClick={() => handleDelete(clinic.id)}>
                    Eliminar
                  </Button>*/}
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </ConfiStyled>

      <Snackbar open={openAlert} autoHideDuration={4000} onClose={handleCloseAlert}>
        <Alert onClose={handleCloseAlert} severity="success" sx={{ width: '100%' }}>
          {alertMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PersonalizarReporteForm;