import Camera from "../../components/Camera";
import Sidebar from "../../components/Navbar";
import { LayoutStyled } from "../../components/LayoutApp/styled";

export default function Foto() {
  return (
    <LayoutStyled>
      <Sidebar />
      <Camera />
    </LayoutStyled>
  );
}

// 📌 Evita que Next.js intente prerenderizar esta página en `yarn build`
export const getServerSideProps = async () => {
  return { props: {} };
};
