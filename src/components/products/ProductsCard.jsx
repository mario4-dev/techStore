// src/components/product/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const images = import.meta.glob('/src/assets/images/products/*.png', { eager: true });

const getImageUrl = (imageName) => {
  const path = `/src/assets/images/products/${imageName}`;
  return images[path]?.default;
};

const ProductsCard = ({ product }) => {
  const imageUrl = getImageUrl(product.image);

  return (
    <Link
      to={`/product/${product.id}`}
      className="block bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 overflow-hidden"
    >
      <div className="p-4">
        {imageUrl && (
          <img src={imageUrl} alt={product.name} className="w-full h-48 object-cover rounded-md mb-4" />
        )}
        {!imageUrl && (
          <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-md mb-4 flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm">
            {product.name} Image
          </div>
        )}
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">{product.name}</h3>
        <p className="text-purple-600 dark:text-purple-400 text-lg font-bold">${product.price}</p>
        <button className="mt-4 w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out">
          Ver Detalles
        </button>
      </div>
    </Link>
  );
};

export default ProductsCard;
