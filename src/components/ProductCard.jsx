import React from 'react';

export const ProductCard = ({ product, onAdd }) => (
  <article className="product-card">
    <img className="product-card__image" src={product.image} alt={product.name} />
    <div className="product-card__info">
      <span className="product-card__category">{product.category}</span>
      <h3 className="product-card__title">{product.name}</h3>
      <p className="product-card__desc">{product.desc}</p>
      <div className="product-card__footer">
        <span className="product-card__price">${product.price.toFixed(2)}</span>
        <button className="button button--secondary" onClick={() => onAdd(product)}>Agregar</button>
      </div>
    </div>
  </article>
);