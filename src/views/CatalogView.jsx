import React, { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { ProductList } from '../components/ProductList';

export const CatalogView = ({ products, onAdd }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="view view--catalog">
      <h2 className="view__title">Catálogo de Productos</h2>
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <ProductList products={filteredProducts} onAdd={onAdd} />
    </div>
  );
};