import { ConsultStyled } from "./Styled" 


export default function ConsultCurrent() {
  return (
    <ConsultStyled>
        <div className="form-wrapper">
        <div className="form-container">
            <div>
                <label>Fecha</label>
                <input type="date"/>
            </div>
            <div>
                <label>Motivo de consulta</label>
                <textarea></textarea>
            </div>
            <div>
                <label>Estudio a Realizar</label>
                <textarea></textarea>
            </div>
            <div>
            <h1>Padecimientos actuales</h1>
                <div className="checkbox-grid">
                    <div>
                        <input type="checkbox"/>
                        <label>Nauseas</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Vomito</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Cefalea</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Acufenos</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Fosfenos</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Calambres</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Agruras</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Tenesmo</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Disuria</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Poliquiuria</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Piuria</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Sangrado</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label for="flujo">Flujo</label>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Enemas en:</label>
                        <input type="text"/>
                    </div>
                    <div>
                        <input type="checkbox"/>
                        <label>Dolor en:</label>
                        <input type="text"/>
                    </div>
                </div>
        <div>
            <label>Otros</label>
            <textarea></textarea>
        </div>
        <div>
            <label>Comentarios y Observaciones Generales</label>
            <textarea></textarea>
        </div>
        <div>
            <label>Tratamiento a Seguir</label>
            <textarea></textarea>
        </div>
        </div>
        <div className="button-container">
            <button className="guardarBtn">Guardar</button>
        </div>
        </div>
        
    </div>
    </ConsultStyled>
  )
}