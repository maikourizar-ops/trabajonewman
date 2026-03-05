import React from 'react';

export const SearchBar = ({ searchTerm, onSearchChange }) => (
  <div className="search-bar">
    <input 
      type="text" 
      className="search-bar__input" 
      placeholder="Buscar por nombre o categoría..." 
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  </div>
);