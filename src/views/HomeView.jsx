import React from 'react';
import { Hero } from '../components/Hero';
import { ProductList } from '../components/ProductList';

export const HomeView = ({ navigate, products, onAdd }) => {
  const featured = products.slice(0, 3);
  return (
    <div className="view view--home">
      <Hero navigate={navigate} />
      <section className="view__section">
        <h2 className="view__title">Productos Destacados</h2>
        <ProductList products={featured} onAdd={onAdd} />
      </section>
    </div>
  );
};