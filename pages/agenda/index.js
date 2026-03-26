import ClinicalAgenda from "../../features/agendaClinic";
import Sidebar from "../../components/Navbar";
import { LayoutStyled } from "../../components/LayoutApp/styled";

export default function Agenda() {
  return (
    <>
      <LayoutStyled>
        <Sidebar />
        <ClinicalAgenda />
      </LayoutStyled>
    </>
  );
}
