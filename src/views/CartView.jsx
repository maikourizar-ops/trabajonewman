import React from 'react';
import { CartItem } from '../components/CartItem';

export const CartView = ({ cart, cartTotal, onRemove, onCheckout }) => (
  <div className="view view--cart">
    <h2 className="view__title">Tu Carrito</h2>
    {cart.length === 0 ? (
      <p className="view__empty-state">El carrito está vacío.</p>
    ) : (
      <div className="cart-container">
        <div className="cart-container__items">
          {cart.map(item => <CartItem key={item.id} item={item} onRemove={onRemove} />)}
        </div>
        <div className="cart-container__summary">
          <h3>Total: ${cartTotal.toFixed(2)}</h3>
          <button className="button button--primary button--full" onClick={onCheckout}>Proceder al Pago</button>
        </div>
      </div>
    )}
  </div>
);