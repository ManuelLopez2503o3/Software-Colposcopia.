import connection from "../../../features/ViewLicense/db";

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const { nombre, apellido, correo, telefono, licencia } = req.body;

        if (!nombre || !apellido || !correo || !telefono || !licencia) {
            return res.status(400).json({ message: 'Todos los campos son requeridos.' });
        }

        try {
            const [rows] = await connection.query(
                'SELECT id, estado_licencia FROM licencias WHERE licencia = ?',
                [licencia]
            );

            if (rows.length === 0 || rows[0].estado_licencia !== 'valida') {
                return res.status(400).json({ message: 'Licencia no válida' });
            }

            await connection.query(
                'INSERT INTO usuarios (nombre, apellido, correo, telefono, licencia_id) VALUES (?, ?, ?, ?, ?)',
                [nombre, apellido, correo, telefono, rows[0].id]
            );

            await connection.query(
                'UPDATE licencias SET estado_licencia = "usada" WHERE id = ?',
                [rows[0].id]
            );

            res.status(200).json({ message: 'Usuario registrado con éxito' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error en el servidor, intenta con otro correo' });
        }
    } else {
        res.status(405).json({ message: 'Método no permitido' });
    }
}