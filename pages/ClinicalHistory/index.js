import { LayoutStyled } from '../../components/LayoutApp/styled'
import BackButton from '../../components/BackButton'
import PatientHistoryList from '../../features/Clinical History'
export default function ClinicalHistory() {
  return (
    <>
      <LayoutStyled>
        <BackButton />
        <PatientHistoryList />
      </LayoutStyled>
    </>
  )
}