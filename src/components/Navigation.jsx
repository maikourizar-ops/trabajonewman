import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navigation = ({ cartCount }) => (
  <header className="header">
    <div className="header__container">
      <h1 className="header__logo">TechShop</h1>
      <nav className="header__nav">
        {/* Usamos NavLink de React Router en lugar de botones con estado */}
        <NavLink to="/" className={({isActive}) => `header__link ${isActive ? 'header__link--active' : ''}`}>Inicio</NavLink>
        <NavLink to="/catalog" className={({isActive}) => `header__link ${isActive ? 'header__link--active' : ''}`}>Catálogo</NavLink>
        <NavLink to="/orders" className={({isActive}) => `header__link ${isActive ? 'header__link--active' : ''}`}>Mis Pedidos</NavLink>
        <NavLink to="/cart" className={({isActive}) => `header__link header__link--cart ${isActive ? 'header__link--active' : ''}`}>
          🛒 Carrito <span className="header__cart-count">{cartCount}</span>
        </NavLink>
      </nav>
    </div>
  </header>
);