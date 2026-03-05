import React from 'react';

export const CartItem = ({ item, onRemove }) => (
  <div className="cart-item">
    <div className="cart-item__info">
      <h4 className="cart-item__title">{item.name}</h4>
      <p className="cart-item__details">Cant: {item.quantity} x ${item.price.toFixed(2)}</p>
    </div>
    <div className="cart-item__actions">
      <span className="cart-item__total">${(item.price * item.quantity).toFixed(2)}</span>
      <button className="button button--danger" onClick={() => onRemove(item.id)}>Eliminar</button>
    </div>
  </div>
);