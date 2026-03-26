import React from "react";
import Sidebar from "../components/Navbar";
import SliderHome from "../components/SliderHome";
import PatientList from "../components/Newpatient";
import Notifications from "../components/Notifications"; // Importa el componente
import useNotifications from "../features/agendaClinic/hooks/useNotifications";

export default function Home() {
  const image = [
    "/img/Sliderimg/1.jpeg",
    "/img/Sliderimg/2.jpeg",
    "/img/Sliderimg/3.jpeg",
  ];
  const { notifications } = useNotifications();
  return (
    <>
      <Notifications notifications={notifications} />
      <Sidebar />
      <SliderHome image={image} interval={5000} />
      <PatientList/>
    </>
  );
}
