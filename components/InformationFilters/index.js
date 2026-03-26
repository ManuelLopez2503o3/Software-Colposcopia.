import React, { useState, useEffect } from 'react';
import { useFilters } from './filterContext';
import { FilterStyled } from './styled';
import { ButtonPrimary } from '../../utils/GlobalStyle';
import Grafica from '../Graphs/Grafica';

export default function Filter({ filterOptions }) {
  const { filters, updateFilters } = useFilters();
  const [localFilters, setLocalFilters] = useState(filters);
  const [showFilters, setShowFilters] = useState(false);
  const [dateFilterType, setDateFilterType] = useState('custom');

  useEffect(() => {
    updateFilters(localFilters);
  }, [localFilters]);

  const handleChange = (key, value) => {
    setLocalFilters({ ...localFilters, [key]: value });
  };

  const handleDateFilterTypeChange = (e) => {
    const selectedType = e.target.value;
    setDateFilterType(selectedType);
    const today = new Date();
    let newFilters = { ...localFilters };

    if (selectedType === 'day') {
      newFilters.fecha_nacimiento_start = today.toISOString().split('T')[0];
      newFilters.fecha_nacimiento_end = today.toISOString().split('T')[0];
    } else if (selectedType === 'week') {
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      newFilters.fecha_nacimiento_start = startOfWeek.toISOString().split('T')[0];
      newFilters.fecha_nacimiento_end = endOfWeek.toISOString().split('T')[0];
    } else if (selectedType === 'month') {
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      newFilters.fecha_nacimiento_start = startOfMonth.toISOString().split('T')[0];
      newFilters.fecha_nacimiento_end = endOfMonth.toISOString().split('T')[0];
    } else {
      newFilters.fecha_nacimiento_start = '';
      newFilters.fecha_nacimiento_end = '';
    }
    setLocalFilters(newFilters);
  };

  return (
    <FilterStyled>
      <div className="filter">
        <ButtonPrimary onClick={() => setShowFilters(!showFilters)} style={{ marginRight: '10px' }}>
          {showFilters ? "Ocultar Filtros" : "Mostrar Filtros"}
        </ButtonPrimary>
        {showFilters && (
          <div>
            <div style={{ marginBottom: '10px' }}>
              <label>Filtrar por Fecha:</label>
              <select value={dateFilterType} onChange={handleDateFilterTypeChange}>
                <option value="day">Día</option>
                <option value="week">Semana</option>
                <option value="month">Mes</option>
                <option value="custom">Rango Personalizado</option>
              </select>
            </div>
            {dateFilterType === 'custom' && (
              <div className="date-inputs">
                <div>
                  <label htmlFor="fecha_nacimiento_start">Desde:</label>
                  <input
                    type="date"
                    id="fecha_nacimiento_start"
                    value={localFilters.fecha_nacimiento_start || ''}
                    onChange={(e) => handleChange("fecha_nacimiento_start", e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="fecha_nacimiento_end">Hasta:</label>
                  <input
                    type="date"
                    id="fecha_nacimiento_end"
                    value={localFilters.fecha_nacimiento_end || ''}
                    onChange={(e) => handleChange("fecha_nacimiento_end", e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </FilterStyled>
  );
}
