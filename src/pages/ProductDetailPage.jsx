// src/pages/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../services/productService';
import Loading from '../components/commons/Loading';

const images = import.meta.glob('/src/assets/images/products/*.png', { eager: true });

const getImageUrl = (imageName) => {
  const path = `/src/assets/images/products/${imageName}`;
  return images[path]?.default;
};

const ProductDetailPage = ({ addToCart }) => {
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
  }, [id]);

  if (loading) {
    return <Loading label="Cargando producto..." />;
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-xl font-bold text-danger">{error}</p>
        <Link to="/" className="btn-primary mt-8">
          Volver al inicio
        </Link>
      </div>
    );
  }

  if (!product) {
    return <Loading label="No se pudo encontrar el producto." />;
  }

  return (
    <div className="relative overflow-hidden">
      <div className="aurora absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Link
          to="/our-products"
          className="inline-flex items-center gap-2 text-sm font-bold text-fg-muted transition-colors hover:text-fg"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          Volver a la tienda
        </Link>

        <article className="editorial-sheet mt-8 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="flex items-center justify-center border-b border-black/10 p-6 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
              {getImageUrl(product.image) ? (
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  className="h-auto max-h-[26rem] w-full object-contain"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center text-sm text-onyx/50">
                  {product.name} Image
                </div>
              )}
            </div>

            <div className="flex flex-col p-6 sm:p-10 lg:p-14">
              <div className="flex flex-wrap gap-2">
                <span className="tag border-black/15 bg-black/5 text-onyx/70">{product.category}</span>
                <span className="tag border-black/15 bg-black/5 text-onyx/70">Ref. #{product.id}</span>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-[-0.03em] text-onyx">
                {product.name}
              </h1>

              <p className="mt-5 text-3xl font-black text-onyx">${product.price}</p>

              <div className="mt-10 border-t border-black/10 pt-8">
                <button onClick={() => addToCart(product)} className="btn-dark w-full sm:w-auto">
                  Añadir al carrito
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-onyx/50">
              Sobre este producto
            </p>
            <div className="mt-6 max-w-prose">
              <p className="font-serif text-xl leading-relaxed text-onyx/85">{product.description}</p>
              <blockquote className="mt-6 border-l-2 border-onyx/20 pl-6 font-serif text-lg italic leading-relaxed text-onyx/60">
                {product.description}
              </blockquote>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default ProductDetailPage;
