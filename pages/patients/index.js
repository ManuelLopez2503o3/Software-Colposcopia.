import Sidebar from "../../components/Navbar"
import PatientList from "../../features/NewPatients"
import FilterProvider from "../../components/InformationFilters/filterContext";
import { LayoutStyled } from "../../components/LayoutApp/styled";



export default function Patients(){
    return(
        <>
        <LayoutStyled>
          <FilterProvider>
          <Sidebar />
          <PatientList/>
          </FilterProvider>
        </LayoutStyled>
        </>
    );

}
export const getServerSideProps = async () => {
  return { props: {} };
};