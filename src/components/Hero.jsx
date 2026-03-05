import React from 'react';
import { Link } from 'react-router-dom'; // 1. Importar Link de react-router-dom

export const Hero = () => ( // 2. Ya no recibimos { navigate } como prop
  <section className="hero">
    <div className="hero__content">
      <h2 className="hero__title">Bienvenido a la revolución digital</h2>
      <p className="hero__subtitle">Encuentra los mejores productos tecnológicos al mejor precio.</p>
      
      {/* 3. Reemplazamos el <button> por <Link> */}
      <Link to="/catalog" className="button button--primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
        Ver Catálogo
      </Link>
      
    </div>
  </section>
);