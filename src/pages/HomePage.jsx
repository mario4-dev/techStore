// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import ProductsCard from '../components/products/ProductsCard';
import Loading from '../components/commons/Loading';

const bentoSpans = [
  'sm:col-span-2 lg:col-span-4',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-4',
];

const HomePage = () => {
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
  }, []);

  if (loading) {
    return <Loading label="Cargando productos..." />;
  }

  const featuredProducts = products.slice(0, 4);
  const minPrice = products.length ? Math.min(...products.map((p) => p.price)) : 0;
  const categories = new Set(products.map((p) => p.category)).size;

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="hero-grid-bg absolute inset-0" aria-hidden="true" />
        <div className="aurora absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt" aria-hidden="true" />
                Tienda editorial
              </p>

              <h1 className="mt-6 text-[clamp(2.75rem,7vw,5.25rem)] font-black leading-[0.95] tracking-[-0.04em] text-fg">
                Bienvenido a <span className="text-cobalt">Nuestra Tienda</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl">
                Explora nuestros productos destacados.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link to="/our-products" className="btn-primary">
                  Ver Más Productos
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
                <a href="#destacados" className="btn-ghost">
                  Descubrir destacados
                </a>
              </div>

              <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-fg-faint">Catálogo</dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-fg">{products.length}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-fg-faint">Categorías</dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-fg">{categories}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-fg-faint">Desde</dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-cobalt">${minPrice}</dd>
                </div>
              </dl>
            </div>

            <div className="relative hidden aspect-square w-full max-w-md sm:block lg:col-span-5 lg:max-w-none" aria-hidden="true">
              <div className="conic-ring absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 opacity-50" />
              <div className="orb absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 bg-cobalt/25" />
              <div className="orb absolute right-0 top-8 h-40 w-40 bg-amber/20" />
              <div className="orb absolute bottom-6 left-0 h-32 w-32 bg-magenta/20" />

              <div className="absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-ink-800/70 p-5 backdrop-blur-sm">
                <p className="eyebrow">Catálogo 2026</p>
                <p className="mt-3 text-3xl font-black leading-tight tracking-[-0.02em] text-fg">
                  Tecnología con
                  <span className="text-cobalt"> criterio</span>
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-fg-faint">
                  <span className="font-mono uppercase tracking-widest">Selección curada</span>
                  <span className="font-mono text-cobalt">#{String(products.length).padStart(2, '0')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="destacados" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">
              <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
              Selección
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-fg sm:text-4xl lg:text-5xl">
              Productos destacados
            </h2>
          </div>
          <Link
            to="/our-products"
            className="inline-flex items-center gap-2 text-sm font-bold text-fg-muted transition-colors hover:text-cobalt"
          >
            Ver todos los productos
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {featuredProducts.map((product, index) => (
            <ProductsCard
              key={product.id}
              product={product}
              variant={index === 0 ? 'feature' : 'default'}
              className={bentoSpans[index]}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
