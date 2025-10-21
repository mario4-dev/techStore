import React from 'react';
import { FaUsers, FaHistory, FaSmile } from 'react-icons/fa';
import LocationSection from '../components/commons/LocationSection'; // Importa el nuevo componente

const AboutUsPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-6 text-center">
          Sobre Nosotros
        </h1>
        <p className="text-gray-700 text-lg mb-4 text-center">
          Bienvenido a <span className="font-semibold text-indigo-500">TechStore</span>, tu destino número uno para la última tecnología. Nos dedicamos a ofrecerte los mejores productos electrónicos con un servicio al cliente excepcional.
        </p>
        <p className="text-gray-700 text-lg mb-8 text-center">
          Nuestra misión es hacer que la tecnología de vanguardia sea accesible para todos, proporcionando una experiencia de compra fácil y agradable.
        </p>

        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-2">
              <FaHistory className="text-indigo-500 text-2xl" />
              <h2 className="text-2xl font-bold text-gray-800">Nuestra Historia</h2>
            </div>
            <p className="text-gray-700 text-base">
              Fundada en 2023, TechStore nació de la visión de un grupo de entusiastas de la tecnología que querían crear una plataforma donde los clientes pudieran encontrar productos de alta calidad y recibir asesoramiento experto. Desde entonces, hemos crecido hasta convertirnos en un referente en el mercado de la electrónica.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-2">
              <FaUsers className="text-indigo-500 text-2xl" />
              <h2 className="text-2xl font-bold text-gray-800">Nuestro Equipo</h2>
            </div>
            <p className="text-gray-700 text-base">
              Contamos con un equipo apasionado y conocedor, siempre dispuesto a ayudarte a encontrar el producto perfecto que se adapte a tus necesidades. Creemos en la innovación, la calidad y la satisfacción del cliente por encima de todo.
            </p>
          </section>

          <section className="text-center mt-10">
            <FaSmile className="text-indigo-500 text-3xl mx-auto mb-2" />
            <p className="text-lg font-medium text-gray-800">
              ¡Gracias por elegir TechStore!
            </p>
          </section>
        </div>
      </div>
      <LocationSection /> {/* Agrega el componente de ubicación aquí */}
    </div>
  );
};

export default AboutUsPage;
