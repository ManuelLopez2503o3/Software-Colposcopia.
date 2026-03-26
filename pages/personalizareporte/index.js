import PersonalizarReporteForm from "../../features/configProfile";
import Sidebar from "../../components/Navbar";
import { LayoutStyled } from "../../components/LayoutApp/styled";

export default function Agenda() {
  return (
    <>
      <LayoutStyled>
        <Sidebar></Sidebar>
        <PersonalizarReporteForm />;
      </LayoutStyled>
    </>
  );
}
