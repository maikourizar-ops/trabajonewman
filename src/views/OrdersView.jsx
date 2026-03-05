import React from 'react';
import { OrderCard } from '../components/OrderCard';

export const OrdersView = ({ orders, onReturn }) => (
  <div className="view view--orders">
    <h2 className="view__title">Mis Pedidos</h2>
    {orders.length === 0 ? (
      <p className="view__empty-state">Aún no has realizado ningún pedido.</p>
    ) : (
      <div className="orders-container">
        {orders.map(order => <OrderCard key={order.id} order={order} onReturn={onReturn} />)}
      </div>
    )}
  </div>
);