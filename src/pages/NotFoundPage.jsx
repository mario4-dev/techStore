import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg animate-fade-in">
      <h1 className="text-6xl font-extrabold text-purple-600 dark:text-purple-400 mb-4">404</h1>
      <p className="text-3xl text-gray-800 dark:text-gray-200 mb-6">Página no encontrada</p>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
        Lo sentimos, la página que buscas no existe.
      </p>
      <Link
        to="/"
        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
      >
        Volver al inicio
      </Link>
    </div>
  );
};

export default NotFoundPage;
