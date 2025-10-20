import React from 'react';
import Header from '../commons/Header';
import Footer from '../commons/Footer';

const MainLayout = ({ children, cartItemCount }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header cartItemCount={cartItemCount} />
      <main className="flex-grow container mx-auto p-4">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
