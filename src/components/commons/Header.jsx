import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartItemCount }) => {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide hover:text-gray-200 transition duration-300">
          Mi Tienda Online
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
              <Link to="/cart" className="hover:text-gray-200 transition duration-300">
                Carrito ({cartItemCount})
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
