import React from 'react';

const NewsletterSubscription = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="mb-6 md:mb-0 md:w-1/2">
          <h2 className="text-3xl font-bold mb-2">Mantente Informado</h2>
          <p className="text-lg text-gray-700">
            Suscríbase a nuestro boletín para recibir ofertas de descuentos anticipados, actualizaciones
            e información sobre nuevos productos.
          </p>
        </div>
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="flex items-center border border-gray-300 rounded-full overflow-hidden max-w-md w-full">
            <input
              type="email"
              placeholder="Correo Electrónico"
              className="flex-grow p-3 outline-none border-none bg-transparent text-gray-700 placeholder-gray-500"
            />
            <button className="bg-purple-800 text-white px-6 py-3 rounded-r-full hover:bg-purple-600 transition-colors duration-300">
              SUSCRIBIRTE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSubscription;
