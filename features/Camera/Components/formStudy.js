

import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { TextField, Drawer, MenuItem, Button, Grid, Select, FormControl, InputLabel, Typography, Box, Tabs, Tab, Paper, Autocomplete } from "@mui/material";
import { jsPDF } from "jspdf";
import { useStudies } from "../../Study/hooks/useStudies";
import { createPatients } from "../../NewPatients/hooks/createPatients";
import { BoxStyle, BoxStyle1, BoxStyle2, PaperStyle, FormControlStyle, ButtonStyle, IframeStyle, customTypographyStyle , ContainerStyle, customTypographyStyle1} from "./formStudyStyle";
const FormStudy = ({ photos }) => {
  const router = useRouter();
  const { id, nombre, edad } = router.query;
  const { updateStudy } = useStudies();
  const { patients } = createPatients();

  const [isDataSaved, setIsDataSaved] = useState(false);
  const [patientData, setPatientData] = useState({
    patientId: id || "",
    nombre: nombre || "",
    Edad: edad || "",
    fecha: new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState({});
  const [clinicData, setClinicData] = useState(null);
  const [logoUrl, setLogoUrl] = useState(null);
  const [logoEnabled, setLogoEnabled] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [pdfPreview, setPdfPreview] = useState(null);
  const [showAdvancedStudy, setShowAdvancedStudy] = useState(false);

  useEffect(() => {
    console.log(photos);
  }, [photos]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPatientData({
      ...patientData,
      [name]: value,
    });
  };

  const isPatientSelected = () => {
    return !!patientData.patientId;
  };

  const handleSave = async () => {
    console.log("Datos antes de enviar:", patientData);

    const newErrors = {};

    if (!patientData.fecha) newErrors.fecha = "La fecha es requerida.";
    if (!patientData.vulva_vagina)
      newErrors.vulva_vagina = "La vulva vaginal es requerida.";
    if (!patientData.colposcopia)
      newErrors.colposcopia = "La colposcopia es requerida.";
    if (!patientData.cervix) newErrors.cervix = "El cérvix es requerido.";
    if (!patientData.zonaTransformacion)
      newErrors.zonaTransformacion = "La zona de transformación es requerida.";
    if (!patientData.epitelioAcetoblanco)
      newErrors.epitelioAcetoblanco = "El epitelio acetoblanco es requerido.";
    if (!patientData.superficie)
      newErrors.superficie = "La superficie es requerida.";
    if (!patientData.pruebaSchiller)
      newErrors.pruebaSchiller = "La prueba de Schiller es requerida.";
    if (!patientData.observaciones)
      newErrors.observaciones = "Las observaciones son requeridas.";
    if (!patientData.diagnosticoColposcopico)
      newErrors.diagnosticoColposcopico =
        "El diagnóstico colposcópico es requerido.";
    if (!patientData.otras)
      newErrors.otras = "Otras observaciones son requeridas.";
    if (!patientData.planAccion)
      newErrors.planAccion = "Plan de acción es requerida.";
    if (!patientData.bordes) newErrors.bordes = "Los bordes son requeridos.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      if (!patientData.patientId) {
        throw new Error(
          "El ID del paciente es requerido para actualizar el estudio"
        );
      }

      console.log(
        "Enviando solicitud PUT con los siguientes datos:",
        patientData
      );

      const response = await fetch("/api/study", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(patientData),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Error al actualizar el estudio: ${errorData}`);
      }

      const updatedStudy = await response.json();
      setIsDataSaved(true);
      const pdfData = generatePDF(photos, updatedStudy, patientData, clinicData);

      const pdfUploadResponse = await fetch("/api/uploadPDF", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdfData: pdfData,
          studyId: updatedStudy.id,
        }),
      });

      if (!pdfUploadResponse.ok) {
        const errorData = await pdfUploadResponse.text();
        throw new Error(`Error al guardar el PDF: ${errorData}`);
      }

      const pdfResult = await pdfUploadResponse.json();
      console.log("PDF guardado en la ruta:", pdfResult.filePath);
      setPdfPreview(pdfResult.filePath);
      setOpenDrawer(true);
      console.log("Datos del estudio actualizados:", updatedStudy);
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al guardar el estudio");
    }
  };
  const toggleAdvancedStudy = () => {
    setShowAdvancedStudy((prev) => !prev);
  };
  useEffect(() => {
    const fetchClinicData = async () => {
      const response = await fetch("/api/doctorReport");
      const data = await response.json();
      if (data && data.length > 0) {
        setClinicData(data[0]);
        if (data[0]?.image) {
          setLogoUrl("/api/Images");
          setLogoEnabled(true);
        }
      }
    };

    fetchClinicData();
  }, []);

  const generatePDF = (photos, studyData, patientData, clinicData) => {
    const pdf = new jsPDF();
    const studyDate = patientData.fecha;

    // 🟢 Encabezado
    const drawHeader = (pdf, clinicData) => {
        pdf.setDrawColor(35, 107, 169); // Color #236ba9
        pdf.setFillColor(35, 107, 169);
        pdf.rect(0, 0, 210, 25, "F");
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(12);
        pdf.setFont("helvetica", "bold");
        pdf.text(`Clínica: ${clinicData.clinica}`, 10, 10);
        pdf.text(`Dirección: ${clinicData.direccion}`, 10, 15);
        pdf.text(`Responsable: ${clinicData.responsable} | Cédula: ${clinicData.cedula}`, 10, 20);
        
        if (clinicData.image) {
            pdf.addImage(clinicData.image.filePath, "JPEG", 170, 2, 30, 20);
        }
    };

    // 🔵 Pie de página
    const drawFooter = (pdf, clinicData) => {
        pdf.setDrawColor(35, 107, 169);
        pdf.setFillColor(35, 107, 169);
        pdf.rect(0, 270, 210, 25, "F");
        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "italic");
        pdf.text(`CON DERECHOS RESERVADOS POR PRAZISE`, 105, 280, { align: "center" });
        pdf.text(`Contacto: ${clinicData.contacto} | Horario: ${clinicData.horarioEntrada} - ${clinicData.horarioCierre}`, 105, 275, { align: "center" });
    };

    // 📄 Primera página: Información del estudio
    drawHeader(pdf, clinicData);
    drawFooter(pdf, clinicData);

    let currentY = 37;
    pdf.setFontSize(16);
    pdf.setTextColor(35, 107, 169);
    pdf.setFont("arial", "bold");
    pdf.text(`COLPOSCOPIA`, 105, 32, { align: "center" });

    pdf.setFontSize(12);
    pdf.setTextColor(0, 0, 0);
    pdf.text(`Paciente:`, 10, currentY);
    pdf.setFont("arial", "normal");
    pdf.text(`${patientData.nombre}`, 50, currentY);

    pdf.setFont("arial", "bold");
    pdf.text(`Edad:`, 120, currentY);
    pdf.setFont("arial", "normal");
    pdf.text(`${patientData.Edad} Años`, 140, currentY);

    pdf.setFont("arial", "bold");
    pdf.text(`Fecha del Estudio:`, 10, currentY + 10);
    pdf.setFont("arial", "normal");
    pdf.text(`${studyDate}`, 50, currentY + 10);

    currentY += 20;
    pdf.setFillColor(138, 220, 220);
    pdf.rect(10, currentY, 190, 7, "F");
    pdf.setTextColor(0, 0, 0);
    pdf.setFont("arial", "bold");
    pdf.text("Resultados del Estudio", 105, currentY + 5, { align: "center" });

    currentY += 15;
    const studyInfo = [
        { label: "Colposcopia", value: studyData.colposcopia },
        { label: "Cérvix", value: studyData.cervix },
        { label: "Zona de Transformación", value: studyData.zonaTransformacion },
        { label: "Epitelio Acetoblanco", value: studyData.epitelioAcetoblanco },
        { label: "Bordes", value: studyData.bordes },
        { label: "Superficie", value: studyData.superficie },
        { label: "Prueba de Schiller", value: studyData.pruebaSchiller },
        { label: "Diagnóstico Colposcópico", value: studyData.diagnosticoColposcopico },
        { label: "Otras", value: studyData.otras },
    ];

    // 📌 Distribuir en dos columnas dentro de la hoja
    let leftX = 10;
    let rightX = 110;
    let rowY = currentY;

    studyInfo.forEach(({ label, value }, index) => {
        const isLeftColumn = index % 2 === 0;
        const x = isLeftColumn ? leftX : rightX;
        
        pdf.setFont("arial", "bold");
        pdf.text(`${label}:`, x, rowY);
        pdf.setFont("arial", "normal");
        pdf.text(value ? value : "No aplica", x + 50, rowY);

        if (!isLeftColumn) rowY += 7;
    });

    // 🟢 Segunda página: Imágenes bien alineadas en UNA SOLA HOJA
    if (Array.isArray(photos) && photos.length > 0) {
        pdf.addPage();
        drawHeader(pdf, clinicData);
        drawFooter(pdf, clinicData);

        let imageY = 50;

        // Encabezado de imágenes
        pdf.setFillColor(138, 220, 220);
        pdf.rect(10, 30, 190, 10, "F");
        pdf.setFontSize(14);
        pdf.setFont("arial", "bold");
        pdf.setTextColor(0, 0, 0);
        pdf.text("📷 Imágenes del Estudio", 105, 38, { align: "center" });

        // 📌 Configuración de imágenes (3 filas, 3 columnas, la última centrada)
        const photosPerRow = 3;
        const maxPhotosPerPage = 10;
        const photoWidth = 50;
        const photoHeight = 40;
        const spacingX = 15;
        const spacingY = 15;
        let currentX = 20;

        photos.slice(0, maxPhotosPerPage - 1).forEach((photo, index) => {
            const imgData = photo.imageData;
            if (imgData) {
                if (index % photosPerRow === 0 && index !== 0) {
                    imageY += photoHeight + spacingY;
                    currentX = 20;
                }

                pdf.addImage(imgData, "JPEG", currentX, imageY, photoWidth, photoHeight);
                currentX += photoWidth + spacingX;
            }
        });

        // 📌 Colocar la última imagen centrada en la fila 3
        const lastImage = photos[maxPhotosPerPage - 1]?.imageData;
        if (lastImage) {
            pdf.addImage(lastImage, "JPEG", 80, imageY + photoHeight + spacingY, photoWidth, photoHeight);
        }
    }

    return pdf.output("datauristring");
};


  useEffect(() => {
    if (pdfPreview) {
      const link = document.createElement('a');
      link.href = pdfPreview;
      link.download = '';
      link.click();
    }
  }, [pdfPreview]);

  return (
    <div style={ContainerStyle}>
      <Box sx={BoxStyle}>
        <Grid container spacing={5}>
          <Grid item xs={10}>
            <Box
              component="form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSave();
              }}
              sx={BoxStyle1}
            >
              <Paper style={PaperStyle}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="h4" gutterBottom align="center" style={customTypographyStyle1}>
                      Nuevo Estudio (
                      {patientData.nombre
                        ? `${patientData.nombre}`
                        : "Sin seleccionar paciente"}
                      )
                    </Typography>
                  </Grid>
                  {!isPatientSelected() && (
                    <Grid item xs={12}>
                      <Autocomplete
                        options={patients}
                        getOptionLabel={(option) => option.nombre}
                        onChange={handlePatientSelect}
                        filterOptions={(options, state) =>
                          state.inputValue
                            ? options.filter((option) =>
                              option.nombre
                                .toLowerCase()
                                .includes(state.inputValue.toLowerCase())
                            )
                            : []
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
                    <FormControl
                      fullWidth
                      error={!!errors.colposcopia}
                      style={FormControlStyle}
                    >
                      <TextField
                        select
                        label="Colposcopia"
                        name="colposcopia"
                        value={patientData.colposcopia || ""}
                        onChange={handleChange}
                        error={!!errors.vulva_vagina}
                      >
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Adecuada">Adecuada</MenuItem>
                        <MenuItem value="No adecuada">No adecuada</MenuItem>
                      </TextField>
                      {errors.colposcopia && (
                        <Typography color="error">
                          {errors.colposcopia}
                        </Typography>
                      )}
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
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Presente">Presente</MenuItem>
                        <MenuItem value="Ausente">Ausente</MenuItem>
                        <MenuItem value="Blanco Fino">Blanco Fino</MenuItem>
                        <MenuItem value="Blanco Grueso">Blanco Grueso</MenuItem>
                        <MenuItem value="Acetofugaz">Acetofugaz</MenuItem>
                      </TextField>
                      {errors.epitelioAcetoblanco && (
                        <Typography color="error">
                          {errors.epitelioAcetoblanco}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>

                  <Grid item xs={2}>
                    <FormControl
                      fullWidth
                      error={!!errors.cervix}
                      style={FormControlStyle}
                    >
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
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Autrofico">Autrófico</MenuItem>
                        <MenuItem value="Eutrofico">Eutrófico</MenuItem>
                        <MenuItem value="Hipertrofico">Hipertrófico</MenuItem>
                        <MenuItem value="Hipotrofico">Hipotrófico</MenuItem>
                      </TextField>
                      {errors.cervix && (
                        <Typography color="error">{errors.cervix}</Typography>
                      )}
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
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Definidos">Definidos</MenuItem>
                        <MenuItem value="Difusos">Difusos</MenuItem>
                        <MenuItem value="Con Relieve">Con Relieve</MenuItem>
                        <MenuItem value="Sin Relieve">Sin Relieve</MenuItem>
                      </TextField>
                      {errors.bordes && (
                        <Typography color="error">{errors.bordes}</Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={3}>
                    <FormControl
                      fullWidth
                      error={!!errors.zonaTransformacion}
                      style={FormControlStyle}
                    >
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
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Normal">Normal</MenuItem>
                        <MenuItem value="Tipo 1">Tipo 1</MenuItem>
                        <MenuItem value="Tipo 2">Tipo 2</MenuItem>
                        <MenuItem value="Tipo 3">Tipo 3</MenuItem>
                        <MenuItem value="Anormal">Anormal</MenuItem>
                        <MenuItem value="Pequeña">Pequeña</MenuItem>
                        <MenuItem value="Intermedia">Intermedia</MenuItem>
                        <MenuItem value="Amplia">Amplia</MenuItem>
                      </TextField>
                      {errors.zonaTransformacion && (
                        <Typography color="error">
                          {errors.zonaTransformacion}
                        </Typography>
                      )}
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
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Micropapilar">Micropapilar</MenuItem>
                        <MenuItem value="Puntilleo Fino">Puntilleo Fino</MenuItem>
                        <MenuItem value="Puntilleo Grueso">
                          Puntilleo Grueso
                        </MenuItem>
                        <MenuItem value="Mosaico Fino">Mosaico Fino</MenuItem>
                        <MenuItem value="Mosaico Grueso">Mosaico Grueso</MenuItem>
                      </TextField>
                      {errors.superficie && (
                        <Typography color="error">{errors.superficie}</Typography>
                      )}
                    </FormControl>
                  </Grid>

                  <Grid item xs={6}>
                    <FormControl
                      fullWidth
                      error={!!errors.pruebaSchiller}
                      style={FormControlStyle}
                    >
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
                        <MenuItem value="No aplica">No aplica</MenuItem>
                        <MenuItem value="Positivo">Positivo</MenuItem>
                        <MenuItem value="Negativo">Negativo</MenuItem>
                      </TextField>
                      {errors.pruebaSchiller && (
                        <Typography color="error">
                          {errors.pruebaSchiller}
                        </Typography>
                      )}
                    </FormControl>

                    <FormControl
                      fullWidth
                      error={!!errors.diagnosticoColposcopico}
                    >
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
                        <MenuItem value="Sin Alteraciones">
                          Sin Alteraciones
                        </MenuItem>
                        <MenuItem value="Alteraciones Inflamatorias">
                          Alteraciones Inflamatorias
                        </MenuItem>
                        <MenuItem value="IVPH">IVPH</MenuItem>
                        <MenuItem value="NIC">NIC</MenuItem>
                        <MenuItem value="Neoplasia Invasora">
                          Neoplasia Invasora
                        </MenuItem>
                        <MenuItem value="Lesiones Sugestivas de Invasión">
                          Lesiones Sugestivas de Invasión
                        </MenuItem>
                        <MenuItem value="Lesion Intraepitelial de Bajo Grado (LIBG)">
                          Lesion Intraepitelial de Bajo Grado (LIBG)
                        </MenuItem>
                        <MenuItem value="Lesion Intraepitelial de Alto Grado (LIAG)">
                          Lesion Intraepitelial de Alto Grado (LIAG)
                        </MenuItem>
                      </TextField>
                      {errors.diagnosticoColposcopico && (
                        <Typography color="error">
                          {errors.diagnosticoColposcopico}
                        </Typography>
                      )}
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
                        <MenuItem value="Eversion Glandular">
                          Eversion Glandular
                        </MenuItem>
                        <MenuItem value="Deciduosis">Deciduosis</MenuItem>
                      </TextField>
                      {errors.otras && (
                        <Typography color="error">{errors.otras}</Typography>
                      )}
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

                  <Grid item xs={12} textAlign="center">

                  </Grid>
                  {showAdvancedStudy && (
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <Grid item xs={12}>
                          <Typography variant="h4" gutterBottom align="center" style={customTypographyStyle}>
                            Colposcopia Resultado
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <FormControl fullWidth>
                            <TextField
                              select
                              label="Visibilidad de la unión escamo columnar"
                              name="VisibilidadEscamoColumnar"
                              value={patientData.VisibilidadEscamoColumnar || ""}
                              onChange={handleChange}
                            >
                              <MenuItem value="No Aplica">No Aplica</MenuItem>
                              <MenuItem value="Completamente Visible">Completamente Visible</MenuItem>
                              <MenuItem value="Parcialmente Visible">Parcialmente Visible</MenuItem>
                              <MenuItem value="No Visible">No Visible</MenuItem>
                            </TextField>
                          </FormControl>
                        </Grid>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="h4" gutterBottom align="center" style={customTypographyStyle}>
                          Hallazgos Colposcopicos Normales
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Epitelio Escamoso Original"
                            name="EpitelioEscamosoOriginal"
                            value={patientData.EpitelioEscamosoOriginal || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="No Aplica">No Aplica</MenuItem>
                            <MenuItem value="Maduro">Maduro</MenuItem>
                            <MenuItem value="Autrofico">Autrófico</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Epitelio Columnar"
                            name="EpitelioComular"
                            value={patientData.EpitelioComular || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="Presente">No Aplica</MenuItem>
                            <MenuItem value="Ausente">Ectopía</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Epitelio Escamoso Metaplástico"
                            name="EpitelioEscamosoOriginalMetaplasico"
                            value={patientData.EpitelioEscamosoOriginalMetaplasico || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="No Aplica">No Aplica</MenuItem>
                            <MenuItem value="Quistes de Naboth">Quistes de Naboth</MenuItem>
                            <MenuItem value="Aperturas Glandulares y/o Criptas Glandulares">Aperturas Glandulares y/o Criptas Glandulares</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="h4" gutterBottom align="center" style={customTypographyStyle}>
                          Hallazgos Colposcopicos Anormales
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Principios Generales"
                            name="PrincipiosGenerales"
                            value={patientData.PrincipiosGenerales || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="No Aplica">No Aplica</MenuItem>
                            <MenuItem value="Tercio Superior/dos tercios inferiores">Tercio Superior/Dos Tercios Inferiores</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Grado 1"
                            name="GradoUno"
                            value={patientData.GradoUno || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="No Aplica">No Aplica</MenuItem>
                            <MenuItem value="Epitelio Acetoblanco Delgado">Epitelio Acetoblanco Delgado</MenuItem>
                            <MenuItem value="Mosaico Fino">Mosaico Fino</MenuItem>
                            <MenuItem value="Puntillado Fino">Puntillado Fino</MenuItem>
                            <MenuItem value="Borde Regular">Borde Regular</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Grado 2"
                            name="GradoDos"
                            value={patientData.GradoDos || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="No Aplica">No Aplica</MenuItem>
                            <MenuItem value="Epitelio Acetoblanco Denso">Epitelio Acetoblanco Denso</MenuItem>
                            <MenuItem value="Aparición Rápida de Epitelio Acetoblanco">Aparición Rápida de Epitelio Acetoblanco</MenuItem>
                            <MenuItem value="rificios Glandulares Abiertos con Bordes Engrosados">Orificios Glandulares Abiertos con Bordes Engrosados</MenuItem>
                            <MenuItem value="Mosaico Grueso">Mosaico Grueso</MenuItem>
                            <MenuItem value="Puntillado Grueso">Puntillado Grueso</MenuItem>
                            <MenuItem value="Bordes Delimitados">Bordes Delimitados</MenuItem>
                            <MenuItem value="Signo del Límite del Borde Interno">Signo del Límite del Borde Interno</MenuItem>
                            <MenuItem value="Signo de Cresta o Sobre Elevado">Signo de Cresta o Sobre Elevado</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="h4" gutterBottom align="center" style={customTypographyStyle}>
                          Hallazgos Varios
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>

                        <FormControl fullWidth>
                          <TextField
                            select
                            label="Hallazgos"
                            name="Hallazgos"
                            value={patientData.Hallazgos || ""}
                            onChange={handleChange}
                          >
                            <MenuItem value="Presente">Presente</MenuItem>
                            <MenuItem value="Ausente">Ausente</MenuItem>
                            <MenuItem value="Blanco Fino">Blanco Fino</MenuItem>
                            <MenuItem value="Blanco Grueso">Blanco Grueso</MenuItem>
                            <MenuItem value="Acetofugaz">Acetofugaz</MenuItem>
                          </TextField>
                        </FormControl>
                      </Grid>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={ButtonStyle}
                      onClick={handleSave}
                    >
                      Guardar Estudio
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={ButtonStyle}
                      onClick={toggleAdvancedStudy}
                    >
                      {showAdvancedStudy ? "Ocultar Estudio Avanzado" : "Estudio Avanzado"}
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </Grid>
        </Grid>
        <Drawer
          anchor="right"
          open={openDrawer}
          onClose={() => setOpenDrawer(false)}
        >
          <Box sx={BoxStyle2}>
            <Typography variant="h6" align="center">
              Vista Previa del PDF:
            </Typography>
            {pdfPreview && (
              <>
                <iframe
                  src={pdfPreview}
                  width="100%"
                  height="800px"
                  style={IframeStyle}
                  title="PDF Preview"
                />
              </>
            )}
            <Button
              variant="contained"
              sx={{ align: "center" }}
              onClick={() => router.push("/patients")}
            >
              Finalizar Estudio
            </Button>
          </Box>
        </Drawer>
      </Box>
    </div>
  );
};

export default FormStudy;

