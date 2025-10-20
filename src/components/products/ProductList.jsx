// src/components/product/ProductList.jsx
import React, { useState, useEffect } from 'react';
import { getProducts } from '../../services/productService';
import ProductsCard from './ProductsCard';

const ProductList = () => {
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
  }, []); // El array vacío asegura que se ejecute solo una vez

  if (loading) {
    return <p className="text-center text-lg text-gray-700 dark:text-gray-300 mt-8">Cargando productos...</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 animate-fade-in">
      {products.map(product => (
        <ProductsCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
