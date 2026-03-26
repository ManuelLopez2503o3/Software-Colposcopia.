import React, { useState } from 'react';
import { CreatePregnacy } from './hooks/createPregnancies';
import TableGeneral from '../../components/TableGeneral';

const PregnacyList = () => {
    const {
        pregnacies,
        loading,
        error,
        createPregnacy,
    } = CreatePregnacy();

    const [newPregnacy, setPregnacy] = useState({
        anoParto: '',
        termino: '',
        resolucion: '',
        sexo: '',
        peso: '',
        evolucion: '',
        alimentacion: '',
        comentarios: ''
    });

    const handleCreatePregancy = async () => {
        try {
            await createPregnacy(newPregnacy);
            setPregancy({
                anoParto: '',
                termino: '',
                resolucion: '',
                sexo: '',
                peso: '',
                evolucion: '',
                alimentacion: '',
                comentarios: ''
            });
        } catch (error) {
            console.error('Error al crear Pregancy:', error);
        }
    };

    const tableHeads = [
        "anoParto",
        "termino",
        "resolucion",
        "sexo",
        "peso",
        "evolucion",
        "alimentacion",
        "comentarios",
        "patientHistoryId",
    ];

    const tableData = pregnacies.map((pregnacy) => [
        pregnacy.anoParto,
        pregnacy.termino,
        pregnacy.resolucion,
        pregnacy.sexo,
        pregnacy.peso,
        pregnacy.evolucion,
        pregnacy.alimentacion,
        pregnacy.comentarios,
        pregnacy.patientHistoryId,
    ]);

    const tableActions = [
        {
            label: "Actualizar",
            onClick: (row) => {
                const pregnacy = pregnacies.find(
                    (p) => p.anoParto === row[0].props.children
                );
                handleOpenUpdateModal(pregnacy.id);
            },
        },
        {
            label: "Eliminar",
            onClick: (row) => {
                const pregnacy = pregnacies.find(
                    (p) => p.anoParto === row[0].props.children
                );
                deletePatient(pregnacy.id);
            },
        },
    ];

    return (
        <div>
            <h1>Lista de Pregancy</h1>
            {loading && <p>Cargando Pregancy...</p>}
            {error && <p>{error}</p>}

            <TableGeneral
                data={tableData}
                heads={tableHeads}
                actions={tableActions}
            />

            <div>
                <h2>Nuevo Pregnacy</h2>
                <input
                    type="date"
                    placeholder="Año de parto"
                    value={newPregnacy.anoParto}
                    onChange={(e) => setPregnacy({ ...newPregnacy, anoParto: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Término"
                    value={newPregnacy.termino}
                    onChange={(e) => setPregnacy({ ...newPregnacy, termino: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Resolución"
                    value={newPregnacy.resolucion}
                    onChange={(e) => setPregnacy({ ...newPregnacy, resolucion: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Sexo"
                    value={newPregnacy.sexo}
                    onChange={(e) => setPregnacy({ ...newPregnacy, sexo: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Peso"
                    value={newPregnacy.peso}
                    onChange={(e) => setPregnacy({ ...newPregnacy, peso: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Evolución"
                    value={newPregnacy.evolucion}
                    onChange={(e) => setPregnacy({ ...newPregnacy, evolucion: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Alimentación"
                    value={newPregnacy.alimentacion}
                    onChange={(e) => setPregnacy({ ...newPregnacy, alimentacion: e.target.value })}
                />
                <textarea
                    placeholder="Comentarios"
                    value={newPregnacy.comentarios}
                    onChange={(e) => setPregnacy({ ...newPregnacy, comentarios: e.target.value })}
                />

                <button onClick={handleCreatePregancy}>Añadir</button>
            </div>
        </div>
    );
};

export default PregnacyList;