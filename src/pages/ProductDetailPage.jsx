// src/pages/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // Importamos hooks de react-router-dom
import { getProductById } from '../services/productService';

const images = import.meta.glob('/src/assets/images/products/*.png', { eager: true });

const getImageUrl = (imageName) => {
  const path = `/src/assets/images/products/${imageName}`;
  return images[path]?.default;
};

const ProductDetailPage = ({ addToCart }) => {
  // useParams nos permite acceder a los parámetros dinámicos de la URL.
  // En nuestra ruta (que definiremos luego como /product/:id), 'id' será el parámetro.
  const { id } = useParams();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        if (data) {
          setProduct(data);
        } else {
          setError('Producto no encontrado.');
        }
      } catch (err) {
        setError('Error al cargar el producto.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]); // El efecto se volverá a ejecutar si el 'id' en la URL cambia

  if (loading) {
    return <p className="text-center text-lg text-gray-700 dark:text-gray-300 mt-8">Cargando producto...</p>;
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <p className="text-red-500 text-xl mb-4">{error}</p>
        <Link to="/" className="text-blue-600 hover:underline dark:text-blue-400">Volver al inicio</Link>
      </div>
    );
  }

  if (!product) {
    return <p className="text-center text-lg text-gray-700 dark:text-gray-300 mt-8">No se pudo encontrar el producto.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 shadow-xl rounded-lg mt-8 animate-fade-in">
      <Link to="/" className="text-blue-600 hover:underline dark:text-blue-400 mb-4 inline-block">← Volver a la tienda</Link>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-4 mb-2">{product.name}</h1>
      {getImageUrl(product.image) && (
        <div className="flex justify-center mb-4">
          <img src={getImageUrl(product.image)} alt={product.name} className="max-w-md h-auto object-cover rounded-md" />
        </div>
      )}
      <p className="text-gray-700 dark:text-gray-300 text-lg mb-4">{product.description}</p>
      <p className="text-3xl font-extrabold text-purple-700 dark:text-purple-400 mb-6">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
      >
        Añadir al carrito
      </button>
    </div>
  );
};

export default ProductDetailPage;
