import React from 'react'
import ViewLicense from '../../features/ViewLicense'

export default function License() {
  return (
    <>
      <ViewLicense />
    </>
  )
}
export const getServerSideProps = async () => {
  return { props: {} };
};