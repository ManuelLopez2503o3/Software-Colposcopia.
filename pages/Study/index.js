import Camera from '../../features/Camera'
import Sidebar from '../../components/Navbar'
import BackButton from '../../components/BackButton'
import PatientList from '../../components/Newpatient'
import { LayoutStyled } from '../../components/LayoutApp/styled'
export default function Study(){
    return(
      <>
        <LayoutStyled>
          <Sidebar  />
          <BackButton/>
          <Camera/>
        </LayoutStyled>
      </> 
    
    ) 
}
export const getServerSideProps = async () => {
  return { props: {} };
};
