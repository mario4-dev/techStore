import React from 'react';
import ProductList from '../components/products/ProductList';

const OurProductsPage = () => {
  return (
    <div className="text-center py-8">
      <h1 className="text-5xl font-extrabold text-gray-800 dark:text-white mb-4 animate-fade-in">Nuestros Productos</h1>
      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 animate-fade-in-delay">Explora nuestra selección de productos.</p>
      <ProductList />
    </div>
  );
};

export default OurProductsPage;
