
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa'; // Importa el icono del carrito

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/our-products', label: 'Nuestros Productos', end: false },
  { to: '/cart', label: 'Carrito', end: false },
];

const Header = ({ cartItemCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 ${
      isActive ? 'bg-cobalt text-fg' : 'text-fg-muted hover:text-fg'
    }`;

  const renderNav = (onNavigate) => (
    <ul className="flex items-center gap-1">
      {navItems.map((item) => (
        <li key={item.to}>
          <NavLink to={item.to} end={item.end} className={linkClass} onClick={onNavigate}>
            {item.label}
            {item.to === '/cart' && cartItemCount > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1 text-[0.6875rem] font-extrabold text-ink-950">
                {cartItemCount}
              </span>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide hover:text-gray-200 transition duration-300">
          TechStore
        </Link>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link to="/" className="hover:text-gray-200 transition duration-300">Inicio</Link>
            </li>
            <li>
              <Link to="/our-products" className="hover:text-gray-200 transition duration-300">Nuestros Productos</Link>
            </li>
            <li>
              <Link to="/about-us" className="hover:text-gray-200 transition duration-300">Nosotros</Link> {/* Nuevo enlace */}
            </li>
            <li>
              <Link to="/cart" className="hover:text-gray-200 transition duration-300 flex items-center space-x-1">
                <FaShoppingCart className="text-xl" /> {/* Icono del carrito */}
                <span className="relative">
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-fg transition-colors duration-200 hover:bg-white/10 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-white/10 bg-ink-900/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden"
          aria-label="Navegación móvil"
        >
          {renderNav(() => setMenuOpen(false))}
        </nav>
      )}
    </header>
  );
};

export default Header;
