import React from 'react';

const LocationSection = () => {
  return (
    <div className="container mx-auto p-4 my-8">
      <h2 className="text-3xl font-bold mb-4 text-center">Nuestra Ubicación</h2>
      <div className="flex justify-center">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3880.202240308291!2d-88.167996226259!3d13.461627403948256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f7ad599b0ec7847%3A0xcc6739761dd5232c!2sMetrocentro%20San%20Miguel!5e0!3m2!1ses-419!2ssv!4v1761055334744!5m2!1ses-419!2ssv"
          width="900"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Metrocentro San Miguel Location"
        ></iframe>
      </div>
    </div>
  );
};

export default LocationSection;
