// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import ProductsCard from '../components/products/ProductsCard';
import HeroSection from '../components/commons/HeroSection'; 
import LocationSection from '../components/commons/LocationSection';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error al cargar los productos:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center text-lg text-gray-700 dark:text-gray-300 mt-8">Cargando productos...</p>;
  }

  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <HeroSection /> {/* Agrega el componente HeroSection aquí */}
      <div className="text-center py-8">
        {/* <h1 className="text-5xl font-extrabold text-gray-800 dark:text-white mb-4 animate-fade-in">Bienvenido a Nuestra Tienda</h1> */}
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 animate-fade-in-delay">Explora nuestros productos destacados.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 animate-fade-in">
          {featuredProducts.map(product => (
            <ProductsCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          to="/our-products"
          className="mt-8 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 inline-block"
        >
          Ver Más Productos
        </Link>
        <LocationSection />
      </div>
    </>
  );
};

export default HomePage;
