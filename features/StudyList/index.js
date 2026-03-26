import React, { useState } from "react";
import { useStudies } from "../Study/hooks/useStudies";
import StudyDrawer from "../../components/StudyDrawer";
import TableGeneral from "../../components/TableGeneral";
import Filter from "../../components/InformationFilters";
import { useFilters } from "../../components/InformationFilters/filterContext";
import SearchBar from "../../components/SearchBar";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import {
  ButtonSecondary,
  ButtonDelete,
  StyledFont,
  ButtonPrimary,
} from "../../utils/GlobalStyle";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Link from "next/link";
import { spanStyle, divStyle, divStyle1, customDivStyle, customH1Style, customPStyle, CheckCircleIconStyle, customSpanStyle, DialogStyle, DialogTitleStyle, DialogContentStyle, paragraphStyle, DialogActionsStyle, ButtonSecondaryStyle } from "./styled";

const StudyList = () => {
  const { studies, deleteStudy } = useStudies();
  const { filters, updateFilters } = useFilters();
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
  const [studyToDelete, setStudyToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleStudyClick = (study) => {
    setSelectedStudy(study);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedStudy(null);
  };

  const handleDeleteStudy = (study) => {
    setStudyToDelete(study);
    setDeleteConfirmationOpen(true);
  };

  const confirmDelete = async () => {
    if (studyToDelete) {
      try {
        console.log(`Eliminando estudio con ID: ${studyToDelete.id}`);
        await deleteStudy(studyToDelete.id);
        setStudyToDelete(null);
      } catch (error) {
        console.error("Error eliminando estudio", error);
      }
    }
    setDeleteConfirmationOpen(false);
  };

  const filterOptions = [
    {
      key: "fecha",
      label: "Fecha de estudio",
      values: [...new Set(studies.map((study) => study.fecha))],
    },
  ];

  const filteredStudies = studies.filter((study) => {
    const dateMatch = (() => {
      const startDate = filters.fecha_start
        ? new Date(filters.fecha_start)
        : null;
      const endDate = filters.fecha_end ? new Date(filters.fecha_end) : null;
      const studyDate = new Date(study.fecha);

      if (startDate && endDate) {
        return studyDate >= startDate && studyDate <= endDate;
      } else if (startDate) {
        return studyDate >= startDate;
      } else if (endDate) {
        return studyDate <= endDate;
      }
      return true;
    })();

    const patientName = study.patient ? study.patient.nombre : "Sin nombre";
    const matchesSearch = patientName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return dateMatch && matchesSearch;
  });

  const tableHeadsStudy = [
    "Nombre",
    "Fecha de estudio",
    "Colposcopia",
    "Cervix",
    "Zona de Transformación",
    "Epitelio Acetoblanco",
    "Prueba de Schiller",
  ];

  const tableDataStudy = filteredStudies.map((study) => {
    const patientName = study.patient ? study.patient.nombre : "Sin nombre";

    return [
      <span
        key={study.id}
        style={spanStyle}
        onClick={() => handleStudyClick(study)}
        studyId={study.id}
      >
        {patientName}
      </span>,
      study.fecha,
      study.colposcopia,
      study.cervix,
      study.zonaTransformacion,
      study.epitelioAcetoblanco,
      study.pruebaSchiller,
    ];
  });

  const tableActionsStudy = [
    {
      label: "Eliminar",
      onClick: (row) => {
        const studyId = row[0].props.studyId;
        const study = studies.find((s) => s.id === studyId);
        if (study) {
          handleDeleteStudy(study);
        }
      },
    },
  ];

  const resetFilters = () => {
    setSearchTerm("");
    updateFilters({});
  };

  return (
    <div style={divStyle}>
      <StyledFont>
        <div style={divStyle1}>
          <Filter filterOptions={filterOptions} resetFilters={resetFilters} />
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <div style={customDivStyle}>
            <h1 style={customH1Style}>
              <p style={customPStyle}>
                <CheckCircleIcon style={CheckCircleIconStyle}/>
                Estudios (
                  <span style={customSpanStyle}>
                    {filteredStudies.length}
                  </span>
                )
              </p>
            </h1>
            <TableGeneral
              data={tableDataStudy}
              heads={tableHeadsStudy}
              actions={tableActionsStudy}
            />
            <StudyDrawer
              open={drawerOpen}
              handleClose={handleCloseDrawer}
              study={selectedStudy}
            />
          </div>
        </div>

        <Dialog
          open={deleteConfirmationOpen}
          onClose={() => setDeleteConfirmationOpen(false)}
          PaperProps={{style: {DialogStyle},}}
        >
          <DialogTitle style={{DialogTitleStyle}}>
            Confirmar Eliminación
          </DialogTitle>
          <DialogContent style={DialogContentStyle}>
          <p style={paragraphStyle}>
              ¿Está seguro de eliminar el estudio con ID{" "}
              <strong>{studyToDelete ? studyToDelete.id : ""}</strong>?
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
      </StyledFont>
    </div>
  );
};

export default StudyList;
