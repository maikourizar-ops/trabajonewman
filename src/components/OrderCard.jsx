import React from 'react';

export const OrderCard = ({ order, onReturn }) => (
  <div className="order-card">
    <div className="order-card__header">
      <span className="order-card__id">Pedido #{order.id}</span>
      <span className={`order-card__status order-card__status--${order.status.toLowerCase()}`}>
        {order.status}
      </span>
    </div>
    <div className="order-card__body">
      <p><strong>Fecha:</strong> {order.date}</p>
      <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
      <p><strong>Artículos:</strong> {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
    </div>
    <div className="order-card__footer">
      {order.status === 'Completado' && (
        <button className="button button--warning" onClick={() => onReturn(order.id)}>Solicitar Devolución</button>
      )}
    </div>
  </div>
);