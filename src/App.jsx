import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import { MOCK_PRODUCTS } from './data/mockData';
import { useCart } from './hooks/useCart';

import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

import { HomeView } from './views/HomeView';
import { CatalogView } from './views/CatalogView';
import { CartView } from './views/CartView';
import { OrdersView } from './views/OrdersView';

export default function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { cart, addToCart, removeFromCart, clearCart, cartTotal, cartCount } = useCart();
  const navigate = useNavigate(); // Hook real de React Router para redireccionar

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      setProducts(MOCK_PRODUCTS);
      setIsLoading(false);
    };
    fetchProducts();
  }, []);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const newOrder = {
      id: Math.floor(Math.random() * 10000),
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: cartTotal,
      status: 'Completado'
    };
    
    setOrders([newOrder, ...orders]);
    clearCart();
    navigate('/orders'); // Redirige a órdenes al comprar
  };

  const handleReturnOrder = (orderId) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: 'Devuelto' } : order
    ));
  };

  if (isLoading) return <div className="loader">Cargando aplicación...</div>;

  return (
    <div className="app-container">
      <Navigation cartCount={cartCount} />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomeView products={products} onAdd={addToCart} />} />
          <Route path="/catalog" element={<CatalogView products={products} onAdd={addToCart} />} />
          <Route path="/cart" element={<CartView cart={cart} cartTotal={cartTotal} onRemove={removeFromCart} onCheckout={handleCheckout} />} />
          <Route path="/orders" element={<OrdersView orders={orders} onReturn={handleReturnOrder} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

