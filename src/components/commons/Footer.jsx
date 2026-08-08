import React from 'react';
import NewsletterSubscription from './NewsletterSubscription'; // Importa el nuevo componente

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <NewsletterSubscription /> {/* Agrega el componente de suscripción */}
      <footer className="bg-gray-800 text-white p-4 text-center shadow-inner mt-8">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} Mi Tienda Online. Todos los derechos reservados.</p>
          <p className="text-sm mt-2">Desarrollado con ❤️ y Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
