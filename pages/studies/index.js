import Sidebar from "../../components/Navbar"
import StudyList from "../../features/StudyList";
import FilterProvider from "../../components/InformationFilters/filterContext";
import { LayoutStyled } from "../../components/LayoutApp/styled";



export default function Patients(){
    return(
        <>
        <LayoutStyled>
          <FilterProvider>
          <Sidebar />
          <StudyList/>
          </FilterProvider>
        </LayoutStyled>
        </>
    );

}
export const getServerSideProps = async () => {
  return { props: {} };
};