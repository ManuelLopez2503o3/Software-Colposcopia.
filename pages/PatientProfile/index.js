import React from 'react'
import PatientProfile from '../../features/patientProfile'
import { LayoutStyled } from '../../components/LayoutApp/styled'
import BackButton from '../../components/BackButton'
import Sidebar from '../../components/Navbar'
export default function patientProfile() {
  return (
    <>
    <LayoutStyled>
      <Sidebar />
      <BackButton />
      <LayoutStyled/>
      <PatientProfile />
    </LayoutStyled>
    </>
  )
}