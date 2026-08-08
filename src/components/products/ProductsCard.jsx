// src/components/products/ProductsCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const images = import.meta.glob('/src/assets/images/products/*.png', { eager: true });

const getImageUrl = (imageName) => {
  const path = `/src/assets/images/products/${imageName}`;
  return images[path]?.default;
};

const ProductsCard = ({ product, variant = 'default', className = '' }) => {
  const imageUrl = getImageUrl(product.image);
  const isFeature = variant === 'feature';

  return (
    <Link
      to={`/product/${product.id}`}
      className={`product-card ${className}`}
    >
      <div className="product-card__media">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            loading="lazy"
            className={`product-card__image w-full object-cover ${
              isFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
            }`}
          />
        ) : (
          <div
            className={`flex w-full items-center justify-center bg-ink-900 text-sm text-fg-faint ${
              isFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
            }`}
          >
            {product.name} Image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="tag">{product.category}</span>
        <h3
          className={`mt-3 font-sans font-black leading-tight tracking-[-0.02em] text-fg ${
            isFeature ? 'text-2xl sm:text-3xl' : 'text-lg'
          }`}
        >
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-faint">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className={`font-black text-cobalt ${isFeature ? 'text-2xl' : 'text-lg'}`}>
            ${product.price}
          </span>
          <span
            className="product-card__arrow grid h-10 w-10 place-items-center rounded-full border"
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductsCard;
