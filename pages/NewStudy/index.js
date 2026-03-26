import Study from '../../features/Study'
import Sidebar from '../../components/Navbar'
import BackButton from '../../components/BackButton'
import PatientList from '../../components/Newpatient'
import { LayoutStyled } from '../../components/LayoutApp/styled'
export default function NewStudy(){
    return(
      <>
        <LayoutStyled>
          <Sidebar  />
          <BackButton/>
          <Study/>
        </LayoutStyled>
      </> 
    
    ) 
}