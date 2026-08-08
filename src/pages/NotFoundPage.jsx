import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20 text-center">
      <div className="aurora absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-fg-faint">
          Error 404
        </p>

        <p className="mt-4 text-[clamp(6rem,24vw,15rem)] font-black leading-none tracking-[-0.05em] text-cobalt [text-shadow:0_0_80px_rgb(61_90_254_/_0.45)]">
          404
        </p>

        <h1 className="mt-6 text-3xl font-extrabold tracking-[-0.02em] text-fg sm:text-4xl">
          Página no encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-fg-muted">
          Lo sentimos, la página que buscas no existe.
        </p>

        <Link to="/" className="btn-primary mt-10">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
