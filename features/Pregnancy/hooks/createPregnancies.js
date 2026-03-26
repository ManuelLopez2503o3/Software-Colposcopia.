import React, { useState, useEffect } from "react";

export const CreatePregnacy = () => {
    const [pregnacies, setPregnacies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    
    const fetchPregancy = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/pregnacy');
            const data = await response.json();
            setPregnacies(data);
        } catch (error) {
            console.log(error);
            setError('Error fetching pregnacies');
        } finally {
            setLoading(false);
        }
    };

    
    const createPregnacy = async (newPregnacy) => {
        setLoading(true);
        try {
           
            const response = await fetch('/api/pregnacy', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newPregnacy),
            });
            const data = await response.json();
            setPregnacies([...pregnacies, data]);
        } catch (error) {
            setError('Error creating pregnacies');
        } finally {
            setLoading(false);
        }
    };
   
    useEffect(() => {
        fetchPregancy();
    }, []);

    return {
        pregnacies,
        loading,
        error,
        createPregnacy,
    };
}