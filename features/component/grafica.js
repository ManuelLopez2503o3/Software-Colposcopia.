import React, { useState, useEffect } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

// Registrar los componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Grafica = () => {
    const [year] = useState(new Date().getFullYear());
    const [chartData, setChartData] = useState(null);

    const fetchPatientData = async () => {
        try {
            const response = await axios.get(`/api/patient?anio=${year}`);
            const data = response.data;

            const monthlyData = Array(12).fill(0);
            data.forEach((item) => {
                const monthIndex = parseInt(item.mes, 10) - 1;
                monthlyData[monthIndex] = item.total;
            });

            setChartData({
                labels: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
                datasets: [
                    {
                        label: `Pacientes registrados en ${year}`,
                        data: monthlyData,
                        borderColor: "rgba(75,192,192,1)",
                        backgroundColor: "rgba(75,192,192,0.2)",
                        borderWidth: 2,
                    },
                ],
            });
        } catch (error) {
            console.error("Error obteniendo datos de pacientes", error);
        }
    };

    useEffect(() => {
        fetchPatientData();
    }, []);

    return (
        <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
            {chartData ? <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} /> : <p>Cargando datos...</p>}
        </div>
    );
};

export default Grafica;
