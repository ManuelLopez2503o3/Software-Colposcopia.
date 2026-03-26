import { LoaderStyled } from './styled';

export default function Loader() {
  return (
    <LoaderStyled>
      <div className="Container">
        <div className="Spinner"></div>
        <p className="Text">Cargando...</p>
      </div>
    </LoaderStyled>
  );
}