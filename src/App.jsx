// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { useState } from 'react';
import NotFoundPage from './pages/NotFoundPage';
import CartPage from './pages/CartPage';
import OurProductsPage from './pages/OurProductsPage';
import AboutUsPage from './pages/AboutUsPage';
import Swal from 'sweetalert2';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        Swal.fire({
          icon: 'success',
          title: 'Producto Actualizado',
          text: `Se ha añadido ${quantity} unidad(es) más de ${product.name} al carrito.`,
          showConfirmButton: false,
          timer: 1500,
        });
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        Swal.fire({
          icon: 'success',
          title: 'Producto Añadido',
          text: `${product.name} ha sido añadido al carrito.`,
          showConfirmButton: false,
          timer: 1500,
        });
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  return (
    <Router>
      <MainLayout cartItemCount={cart.length}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/our-products" element={<OurProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
