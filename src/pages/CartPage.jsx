import React from 'react';

const images = import.meta.glob('/src/assets/images/products/*.png', { eager: true });

const getImageUrl = (imageName) => {
  const path = `/src/assets/images/products/${imageName}`;
  return images[path]?.default;
};

const CartPage = ({ cart, updateQuantity, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Tu Carrito de Compras</h1>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b py-4">
              <div className="flex items-center">
                {getImageUrl(item.image) && (
                  <img src={getImageUrl(item.image)} alt={item.name} className="w-20 h-20 object-cover mr-4" />
                )}
                <div>
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  className="w-16 text-center border rounded-md mr-4"
                />
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
          <div className="text-right text-2xl font-bold mt-6">
            Total: ${total.toFixed(2)}
          </div>
          <div className="text-right mt-4">
            <button className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600">
              Proceder al Pago
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
