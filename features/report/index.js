import React, { useState } from "react";
import Grafica from "../../features/component/grafica";
import { ButtonPrimary } from "../../utils/GlobalStyle";

const ReportModule = () => {
    const [showReport, setShowReport] = useState(false);

    const handleGenerateReport = () => {
        setShowReport(true);
    };

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <ButtonPrimary onClick={handleGenerateReport} style={{ marginBottom: "20px" }}>
                📄 Generar Reporte
            </ButtonPrimary>

            {showReport && (
                <div style={{ border: "2px solid #ccc", borderRadius: "10px", padding: "20px", maxWidth: "800px", margin: "auto", background: "#f9f9f9" }}>
                    <h2>📋 Reporte Mensual</h2>
                    <p>Este reporte muestra el número de pacientes registrados en el último mes.</p>
                    <Grafica />
                </div>
            )}
        </div>
    );
};

export default ReportModule;
