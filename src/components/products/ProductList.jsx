// src/components/products/ProductList.jsx
import React, { useState, useEffect } from 'react';
import { getProducts } from '../../services/productService';
import ProductsCard from './ProductsCard';
import Loading from '../commons/Loading';

const bentoSpans = [
  'sm:col-span-2 lg:col-span-4',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-4',
  'lg:col-span-3',
  'lg:col-span-3',
];

const getSpan = (index) => bentoSpans[index % bentoSpans.length];

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error al cargar los productos:', error);
        setLoading(false);
      });
  }, []); // El array vacío asegura que se ejecute solo una vez

  if (loading) {
    return <Loading label="Cargando productos..." />;
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {products.map((product, index) => (
        <ProductsCard
          key={product.id}
          product={product}
          variant={index === 0 ? 'feature' : 'default'}
          className={getSpan(index)}
        />
      ))}
    </div>
  );
};

export default ProductList;
