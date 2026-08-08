import React from 'react';
import ProductList from '../components/products/ProductList';

const OurProductsPage = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="aurora absolute inset-x-0 top-0 h-96" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="eyebrow">
          <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
          Catálogo
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.03em] text-fg sm:text-5xl lg:text-6xl">
          Nuestros Productos
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-muted">
          Explora nuestra selección de productos.
        </p>

        <div className="mt-10 lg:mt-14">
          <ProductList />
        </div>
      </div>
    </div>
  );
};

export default OurProductsPage;
