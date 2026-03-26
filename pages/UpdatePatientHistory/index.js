import UpdatePatientHistoryList from "../../features/updatePatientHistory"
import { LayoutStyled } from "../../components/LayoutApp/styled"
import BackButton from "../../components/BackButton"
export default function UpdatePatientHistory() {
    return (
        <>
            <LayoutStyled>
                <BackButton />
                <UpdatePatientHistoryList />
            </LayoutStyled>
        </>
    )
}