import React from 'react';
import Header from '../commons/Header';
import Footer from '../commons/Footer';

const MainLayout = ({ children, cartItemCount }) => {
  return (
    <div className="flex min-h-screen flex-col bg-ink-950 text-fg">
      <Header cartItemCount={cartItemCount} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
