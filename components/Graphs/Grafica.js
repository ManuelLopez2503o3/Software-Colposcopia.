import { useStats } from "../../components/Graphs/useStats"; // Ajusta la rutaimport React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import styled from "styled-components";
import moment from "moment";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraphContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  width: 80%;
  max-width: 900px;
  margin: 20px auto;
`;

const StyledBarChart = styled.div`
  width: 100%;
  height: 350px;
`;

const Grafica = () => {
  const { stats, loading, error } = useStats();

  if (loading) return <p>📊 Cargando datos...</p>;
  if (error) return <p>❌ Error al cargar datos</p>;
  if (!stats || stats.length === 0) return <p>⚠️ No hay datos disponibles</p>;

  console.log("📊 Datos recibidos para la gráfica:", stats);

  // 🔹 Agrupar los datos por fecha correctamente
  const countsByDate = stats.reduce((acc, patient) => {
    const date = moment(patient.fecha_registro).format("YYYY-MM-DD"); // Convertimos la fecha a YYYY-MM-DD
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  // 🔹 Transformar el objeto en arrays ordenados para la gráfica
  const labels = Object.keys(countsByDate).sort((a, b) => new Date(a) - new Date(b)); // Ordenamos por fecha
  const values = labels.map((date) => countsByDate[date]);

  const data = {
    labels: labels.length > 0 ? labels : ["Sin datos"],
    datasets: [
      {
        label: "Pacientes Registrados",
        data: values.length > 0 ? values : [0],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Registros de Pacientes por Fecha" },
    },
    scales: {
      x: { title: { display: true, text: "Fecha" } },
      y: { title: { display: true, text: "Cantidad de Pacientes" } },
    },
  };

  return (
    <GraphContainer>
      <StyledBarChart>
        <Bar data={data} options={options} />
      </StyledBarChart>
    </GraphContainer>
  );
};

export default Grafica;