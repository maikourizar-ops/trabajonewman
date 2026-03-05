import React from 'react';
import { ProductCard } from './ProductCard'; // Importamos la tarjeta que usa este componente

export const ProductList = ({ products, onAdd }) => (
  <div className="product-list">
    {products.length > 0 ? (
      products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)
    ) : (
      <p className="product-list__empty">No se encontraron productos.</p>
    )}
  </div>
);