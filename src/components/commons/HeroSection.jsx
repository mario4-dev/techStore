import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'; // Importa los iconos de redes sociales

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 mt-0 text-center">
      <div className="container mx-auto relative">
        <h1 className="text-5xl font-extrabold mb-4 leading-tight">Bienvenido a TechStore</h1>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          No hay mejor lugar en internet para encontrar y comprar tecnología de vanguardia.
        </p>
        {/* Puedes añadir un botón o más contenido aquí si es necesario */}
      </div>
      <div className="absolute bottom-4 right-6 flex space-x-4">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 transition duration-300">
          <FaFacebook className="text-3xl" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 transition duration-300">
          <FaTwitter className="text-3xl" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 transition duration-300">
          <FaInstagram className="text-3xl" />
        </a>
      </div>
    </div>
  );
};

export default HeroSection;
