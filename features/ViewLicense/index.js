import { Box, Typography, Paper, Checkbox, FormControlLabel, TextField, Button, Alert } from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { customBoxFlexStyle, customBoxCenteredStyle, customPaperStyle, customBoxBackgroundStyle, customPaperSmallStyle, formBoxStyle, customBoxCenterStyle, alertStyle, errorAlertStyle } from './styled';

export default function ViewLicense() {
    const [isChecked, setIsChecked] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [isClient, setIsClient] = useState(false);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        correo: '',
        telefono: '',
        licencia: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isClient) {
            setIsClient(true);
            const licenseActivated = localStorage.getItem('licenseActivated');
            if (licenseActivated) {
                router.push('/');
            } else {
                setLoading(false);
            }
        }
    }, [router, isClient]);

    const handleCheckboxChange = (event) => {
        setIsChecked(event.target.checked);
        setShowForm(event.target.checked);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "telefono") {
            const validValue = value.replace(/[^0-9]/g, "").slice(0, 10);
            setFormData({ ...formData, [name]: validValue });
        } else if (name === "nombre" || name === "apellido") {
            const validValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
            setFormData({ ...formData, [name]: validValue });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleActivationSubmit = async () => {
        event.preventDefault();
        try {
            setError('');
            setMessage('');
            const response = await axios.post('/api/license', formData);

            if (response.status === 200) {
                setMessage('Activación exitosa. Espere un segundo.');
                localStorage.setItem('licenseActivated', 'true');
                setTimeout(() => {
                    router.push('/');
                }, 1000);
            }
        } catch (error) {
            if (error.response && error.response.data) {
                setError(error.response.data.message || 'Error al activar la licencia. Por favor, intente nuevamente.');
            } else {
                setError('Error al activar la licencia. Por favor, intente nuevamente.');
            }
        }
    };

    if (!isClient || loading) {
        return null;
    }

    return (
        <>
            <Box sx={customBoxFlexStyle}>
                <Paper elevation={3} sx={customPaperStyle}>
                    <Typography color="primary" variant="h4" align="center" gutterBottom>Licencia de Software</Typography>

                    <Box sx={customBoxBackgroundStyle}>
                        <Typography>
                            <strong>1. LICENCIA DE PRODUCTO SOFTWARE</strong> <br />
                            El PRODUCTO SOFTWARE se encuentra protegido por leyes de derechos de autor y por tratados internacionales sobre derechos de autor, así como por otras leyes y tratados sobre la propiedad intelectual. El PRODUCTO SOFTWARE se concede bajo licencia, no se vende.
                            <br /><br />

                            <strong>1.1 CONCESIÓN DE LICENCIA</strong><br />
                            Este CLUF le otorga los siguientes derechos:
                            <div>
                                <ul>
                                    <li><strong>Software de Aplicaciones:</strong> Podrá instalar y usar una copia del PRODUCTO SOFTWARE o cualquier versión anterior para el mismo sistema operativo en un único equipo o PC. El usuario principal del equipo o PC en que se instaló el PRODUCTO SOFTWARE podrá hacer una segunda copia para su uso exclusivo en un equipo o PC portátil.</li>
                                    <li><strong>Almacenamiento/Uso en la red:</strong> Podrá también almacenar o instalar una copia del PRODUCTO SOFTWARE en un dispositivo de almacenamiento, tal como un servidor de red, que se use sólo para instalar o ejecutar el PRODUCTO SOFTWARE en sus otros equipos o PCs dentro de una red interna; sin embargo, usted deberá adquirir y dedicar una licencia para cada PC o equipo separado en cuyo dispositivo de almacenamiento instale o ejecute el PRODUCTO SOFTWARE. No podrá compartir ni usar simultáneamente en diferentes PCs una licencia para el PRODUCTO SOFTWARE.</li>
                                    <li><strong>Paquete de Licencia:</strong> Si usted ha adquirido este CLUF en un Paquete de Licencia, Microsoft podrá hacer la cantidad de copias adicionales de la porción del software del PRODUCTO SOFTWARE autorizada en los materiales impresos de este CLUF y podrá usar cada copia de la manera especificada arriba. También está autorizado a hacer la cantidad de copias secundarias para usar en los equipos o PCs portátiles que se especifican arriba.</li>
                                </ul>
                            </div>

                            <strong>1.2 DESCRIPCIÓN DE OTROS DERECHOS Y LIMITACIONES</strong><br />
                            <div>
                                <ul>
                                    <li><strong>Software de Edición Académica:</strong> Si el PRODUCTO SOFTWARE se identifica como de "Edición Académica" o "EA," usted deberá ser un "Usuario dedicado a la enseñanza calificado" para usar el PRODUCTO SOFTWARE. Si no es un Usuario dedicado a la enseñanza calificado, no tendrá ningún derecho bajo este CLUF. Para determinar si usted es un Usuario dedicado a la enseñanza calificado, póngase en contacto con (Dirección entidad).</li>
                                    <li><strong>Software no para la venta:</strong> Si el PRODUCTO SOFTWARE se encuentra marcado como "No para reventa" o "NPR", no obstante las otras secciones de este CLUF, no podrá revender, o de otra manera transferir por ningún valor el PRODUCTO SOFTWARE.</li>
                                    <li><strong>Limitaciones en materia de ingeniería inversa, descompilación y desensamblaje:</strong> No podrá utilizar técnicas de ingeniería inversa, descompilar ni desensamblar el PRODUCTO SOFTWARE, excepto y sólo en el caso que tal actividad esté expresamente permitida por la ley aplicable, no obstante esta limitación.</li>
                                    <li><strong>Separación de componentes:</strong> El PRODUCTO SOFTWARE se otorga bajo licencia como un producto único. Sus partes componentes no pueden separarse para ser usadas en más de un equipo o PC.</li>
                                    <li><strong>Alquiler:</strong> No podrá alquilar, arrendar o prestar el PRODUCTO SOFTWARE.</li>
                                    <li><strong>Servicios de soporte:</strong> (Nombre entidad) podrá proporcionarle los servicios de soporte relacionados con el PRODUCTO SOFTWARE ("Servicios de soporte"). El uso de los Servicios de soporte se encuentra regido por las disposiciones y programas de (Nombre entidad) que se describen en el manual del usuario, en la documentación "en línea" y/o en otros materiales proporcionados por (nombre entidad). Todo código de software complementario que se proporcione como parte de los Servicios de soporte será considerado parte del PRODUCTO SOFTWARE y estará sujeto a los términos y condiciones de este CLUF. Con respecto a la información técnica que usted proporcione a (nombre entidad) como parte de los Servicios de soporte, (nombre entidad) podrá utilizar esa información con fines comerciales, incluso para soporte del producto y desarrollo. no utilizará esa información en una manera que lo identifique a usted personalmente.</li>
                                    <li><strong>Transferencia del software:</strong> Todos los derechos otorgados por el presente CLUF sólo se pueden transferir de manera permanente con la condición de que no retenga copia alguna, de que transfiera el PRODUCTO SOFTWARE completo (incluyendo todas las partes componentes, los medios y los materiales impresos, cualquier actualización, este CLUF y si corresponde, el Certificado de Autenticidad), y de que el receptor acepte los términos de este CLUF. Si el PRODUCTO SOFTWARE es una actualización, cualquier transferencia deberá incluir todas las versiones anteriores del PRODUCTO SOFTWARE.</li>
                                    <li><strong>Terminación:</strong> Sin perjuicio de cualquier otro derecho, (nombre entidad) puede terminar este CLUF si usted no cumple con los términos y condiciones del mismo. En dicho caso, deberá destruir todas las copias del PRODUCTO SOFTWARE y todos sus componentes.</li>
                                </ul>
                            </div>

                            <strong>1.3 ACTUALIZACIONES</strong><br />
                            Si el PRODUCTO SOFTWARE se encuentra marcado como una actualización, usted deberá tener la licencia correspondiente para usar un producto identificado como de actualización por Microsoft a los fines de poder usar el PRODUCTO SOFTWARE. Un PRODUCTO SOFTWARE marcado como actualización reemplaza o complementa al producto usado como base para otorgarle la actualización. Usted podrá usar el producto actualizado resultante únicamente de acuerdo con los términos de este CLUF. Si el PRODUCTO SOFTWARE es una actualización de un componente de un paquete de programas de software del que ha obtenido licencia como un producto individual, el PRODUCTO SOFTWARE podrá usarse y transferirse sólo como parte de ese paquete del producto individual y no podrá separarse para usarse en más de un equipo o PC.
                            <br /><br />

                            <strong>2. DERECHOS DE AUTOR</strong><br />
                            La titularidad y derechos de autor con respecto al PRODUCTO SOFTWARE (incluyendo pero no limitándose a imágenes, fotografías, figuras animadas, vídeo, audio, música, texto y "applets" o subprogramas incorporados al PRODUCTO SOFTWARE), los materiales impresos que lo acompañan y cualquier copia del PRODUCTO SOFTWARE son propiedad de (Nombre entidad) o de sus proveedores. El PRODUCTO SOFTWARE se encuentra protegido por leyes sobre derechos de autor y por disposiciones de tratados internacionales. Por consiguiente, deberá tratar al PRODUCTO SOFTWARE como cualquier otro material sujeto a derechos de autor excepto que podrá instalar el PRODUCTO SOFTWARE en un solo equipo o PC siempre que mantenga el original solamente para fines de copia de seguridad (o copia de respaldo) o archivo. No podrá copiar los materiales impresos que acompañan al PRODUCTO SOFTWARE.
                            <br /><br />

                            <strong>3. SOFTWARE EN MEDIO DUAL</strong><br />
                            Es posible que reciba el PRODUCTO SOFTWARE en más de un medio. Independientemente del tipo o tamaño del medio que reciba, sólo podrá usar el medio que sea apropiado para su único equipo o PC. No podrá usar o instalar el otro medio en otro equipo o PC. No podrá prestar, alquilar, arrendar o de otra manera transferir el otro medio a otro usuario, excepto como parte de una transferencia permanente (como se dispone arriba) del PRODUCTO SOFTWARE.
                            <br /><br />

                            <strong>IMPORTANTE - LEA DETENIDAMENTE:</strong><br />
                            Este Contrato de Licencia para el Usuario Final ("CLUF") constituye un acuerdo legal entre usted (ya sea una persona física o una entidad jurídica) y (Nombre entidad) respecto al producto de software indicado arriba, el que incluye software y puede incluir medios relacionados, materiales impresos y cualquier documentación "en línea" o electrónica ("PRODUCTO SOFTWARE"). Al instalar, copiar o de otra manera usar el PRODUCTO SOFTWARE, usted acepta quedar obligado por los términos del presente CLUF. Si no está de acuerdo con los términos del presente CLUF, no podrá instalar ni usar el PRODUCTO SOFTWARE; por el contrario, devuélvalo al lugar donde lo adquirio.
                        </Typography>
                    </Box>
                    <Box sx={customBoxCenteredStyle}>
                        <FormControlLabel control={<Checkbox checked={isChecked} onChange={handleCheckboxChange} inputProps={{ 'aria-label': 'Checkbox A' }} />}
                            label="Acepto los términos y condiciones" />
                    </Box>
                </Paper>
                {isClient && showForm && (
                    <Paper elevation={3} sx={customPaperSmallStyle}>
                        <Typography color="primary" variant="h4" align="center" gutterBottom>Activación de Producto</Typography>
                        <Box component="form" sx={formBoxStyle}>
                            <TextField label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} variant="outlined" fullWidth />
                            <TextField label="Apellido" name="apellido" value={formData.apellido} onChange={handleChange} variant="outlined" fullWidth />
                            <TextField label="Correo" name="correo" type="email" value={formData.correo} onChange={handleChange} variant="outlined" fullWidth />
                            <TextField label="Teléfono" name="telefono" type="tel" value={formData.telefono} onChange={handleChange} variant="outlined" fullWidth />
                            <TextField label="Licencia" name="licencia" value={formData.licencia} onChange={handleChange} variant="outlined" fullWidth />
                        </Box>
                        {message && <Alert severity="success" sx={alertStyle}>{message}</Alert>}
                        {error && <Alert severity="error" sx={errorAlertStyle}>{error}</Alert>}
                        <Box display="flex" justifyContent="center" sx={customBoxCenterStyle}>
                            <Button variant="contained" color="primary" onClick={handleActivationSubmit}>Activar</Button>
                        </Box>
                    </Paper>
                )}
            </Box>
        </>
    );
}