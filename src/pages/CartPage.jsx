import React from 'react';
import { Link } from 'react-router-dom';

const images = import.meta.glob('/src/assets/images/products/*.png', { eager: true });

const getImageUrl = (imageName) => {
  const path = `/src/assets/images/products/${imageName}`;
  return images[path]?.default;
};

const CartPage = ({ cart, updateQuantity, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <p className="eyebrow">
        <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
        Carrito
      </p>
      <h1 className="mt-3 text-4xl font-black tracking-[-0.03em] text-fg sm:text-5xl">
        Tu Carrito de Compras
      </h1>

      {cart.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-white/15 bg-ink-900/40 p-10 text-center sm:p-14">
          <p className="text-2xl font-extrabold text-fg">Tu carrito está vacío.</p>
          <p className="mt-2 text-fg-faint">Explora el catálogo y añade tus primeros productos.</p>
          <Link to="/our-products" className="btn-primary mt-8">
            Explorar productos
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-ink-800/60 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
              >
                <div className="flex items-center gap-4 sm:flex-1">
                  {getImageUrl(item.image) ? (
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-2xl border border-white/10 object-cover"
                    />
                  ) : (
                    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink-900 text-xs text-fg-faint">
                      {item.name}
                    </div>
                  )}
                  <div>
                    <h2 className="text-lg font-extrabold leading-tight text-fg">{item.name}</h2>
                    <p className="mt-1 text-sm text-fg-faint">${item.price.toFixed(2)} por unidad</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <label htmlFor={`qty-${item.id}`} className="sr-only">
                    Cantidad de {item.name}
                  </label>
                  <input
                    id={`qty-${item.id}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                    className="h-11 w-20 rounded-xl border border-white/15 bg-ink-950 text-center font-bold text-fg focus:border-cobalt"
                  />
                  <span className="w-24 text-right font-extrabold text-cobalt">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button onClick={() => removeFromCart(item.id)} className="btn-danger">
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-white/10 bg-ink-800/60 p-6 lg:sticky lg:top-24">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-fg-faint">
              Resumen
            </p>

            <div className="mt-6 space-y-3 border-b border-white/10 pb-6 text-sm">
              <div className="flex items-center justify-between text-fg-muted">
                <span>Subtotal</span>
                <span className="font-bold text-fg">${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-fg-muted">
                <span>Artículos</span>
                <span className="font-bold text-fg">{cart.length}</span>
              </div>
            </div>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-extrabold text-fg">Total</span>
              <span className="text-3xl font-black text-cobalt">${total.toFixed(2)}</span>
            </div>

            <button className="btn-primary mt-6 w-full">Proceder al Pago</button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CartPage;
