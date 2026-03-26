import React, { useState, useEffect, useCallback } from "react";

export const usePatientHistory = () => {
    const [patientHistory, setPatientHistory] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

   
    const fetchPatientHistoryById = useCallback(async (patientId) => {
        if (!patientId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`/api/patientHistory?patientId=${patientId}`);
            if (!response.ok) throw new Error('Error al obtener el historial del paciente');

            const data = await response.json();
            setPatientHistory(data);
        } catch (error) {
            console.error(error);
            setError('Error al obtener el historial del paciente');
        } finally {
            setLoading(false);
        }
    }, []);

    
    const createPatientHistory = async (newPatientHistory) => {
        setLoading(true);
        try {
            const response = await fetch('/api/patientHistory', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...newPatientHistory,
                    patientId: parseInt(newPatientHistory.patientId),
                }),
            });
            const data = await response.json();
            setPatientHistory(data);
        } catch (error) {
            setError('Error creating patient history');
        } finally {
            setLoading(false);
        }
    };

    
    const updatePatientHistory = async (updatedPatientHistory) => {
        setLoading(true);
        try {
            const response = await fetch('/api/patientHistory', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...updatedPatientHistory,
                    patientId: parseInt(updatedPatientHistory.patientId),
                }),
            });

            if (!response.ok) {
                throw new Error('Error al actualizar el historial');
            }

            const data = await response.json();
            console.log('Datos actualizados:', data);

            setPatientHistory((prevHistory) => ({
                ...prevHistory,
                ...data,
            }));
        } catch (error) {
            console.error('Error al actualizar el historial clínico:', error);
            setError('Error al actualizar el historial clínico');
        } finally {
            setLoading(false);
        }
    };

    return {
        patientHistory,
        loading,
        error,
        createPatientHistory,
        updatePatientHistory,
        fetchPatientHistoryById,
    };
};