import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa'; // Importa el icono del carrito

const Header = ({ cartItemCount }) => {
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
      </div>
    </header>
  );
};

export default Header;
