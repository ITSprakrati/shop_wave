import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice, truncate } from "../utils/helpers";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="page-enter max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-6xl mb-6">🛒</p>
        <h2 className="font-heading text-3xl font-semibold text-stone-800 mb-3">
          Your cart is empty
        </h2>
        <p className="text-stone-400 mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/products" className="btn-primary">
          Start Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-5xl mx-auto px-4 py-12">
      <h1 className="font-heading text-4xl font-semibold text-stone-800 mb-8">
        Your Cart <span className="text-stone-400 text-2xl font-normal">({cartItems.length} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* ── Cart items list ── */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-stone-100 rounded-2xl p-4 flex gap-4 items-center shadow-sm"
            >
              {/* Product image */}
              <Link to={`/product/${item.id}`} className="shrink-0">
                <div className="w-20 h-20 bg-stone-50 rounded-xl flex items-center justify-center border border-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-16 max-w-16 object-contain"
                  />
                </div>
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`}>
                  <p className="text-sm font-medium text-stone-800 leading-snug hover:text-brand-600 transition-colors">
                    {truncate(item.title, 55)}
                  </p>
                </Link>
                <p className="text-xs text-stone-400 capitalize mt-0.5">{item.category}</p>
                <p className="text-sm font-semibold text-stone-900 mt-1">
                  {formatPrice(item.price * item.qty)}
                </p>
              </div>

              {/* Qty controls */}
              <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden shrink-0">
                <button
                  onClick={() => updateQuantity(item.id, item.qty - 1)}
                  className="px-3 py-2 text-stone-500 hover:bg-stone-100 transition-colors"
                >
                  −
                </button>
                <span className="px-3 py-2 text-sm font-medium text-stone-700 border-x border-stone-200">
                  {item.qty}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.qty + 1)}
                  className="px-3 py-2 text-stone-500 hover:bg-stone-100 transition-colors"
                >
                  +
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="shrink-0 text-stone-300 hover:text-red-400 transition-colors p-1"
                aria-label="Remove item"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* ── Order summary ── */}
        <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm sticky top-24">
          <h2 className="font-heading text-xl font-semibold text-stone-800 mb-5">
            Order Summary
          </h2>

          <div className="space-y-3 mb-5 text-sm">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-stone-500">
                <span className="truncate mr-2 max-w-[180px]">
                  {truncate(item.title, 28)} × {item.qty}
                </span>
                <span className="shrink-0 font-medium text-stone-700">
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-100 pt-4 mb-6">
            <div className="flex justify-between font-semibold text-stone-900 text-lg">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <p className="text-xs text-stone-400 mt-1">Taxes and shipping calculated at checkout</p>
          </div>

          <Link to="/checkout" className="btn-primary block text-center text-sm">
            Proceed to Checkout →
          </Link>
          <Link to="/products" className="btn-outline block text-center text-sm mt-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
