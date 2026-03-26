import React, { createContext, useContext, useState } from 'react';

const FilterContext = createContext();

export default function FilterProvider({ children }) {
    const [filters, setFilters] = useState({
        fecha_start: '',
        fecha_end: '',
 
    });

    const updateFilters = (newFilters) => {
        setFilters((prevFilters) => ({ ...prevFilters, ...newFilters }));
    };

    const resetFilters = () => {
        setFilters({
            fecha_start: '',
            fecha_end: '',
        });
    };

    return (
        <FilterContext.Provider value={{ filters, updateFilters, resetFilters }}>
            {children}
        </FilterContext.Provider>
    );
};

export const useFilters = () => {
    return useContext(FilterContext);
};
