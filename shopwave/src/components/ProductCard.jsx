import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { truncate, formatPrice, starsArray } from "../utils/helpers";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = cartItems.some((i) => i.id === product.id);

  function handleAdd(e) {
    e.preventDefault(); // don't navigate when clicking the button inside the link
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const stars = starsArray(product.rating?.rate ?? 0);

  return (
    <div className="card flex flex-col group">
      {/* Image area */}
      <Link to={`/product/${product.id}`} className="block bg-stone-50 p-6 h-52 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category */}
        <span className="badge mb-2 self-start capitalize">{product.category}</span>

        {/* Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium text-stone-800 leading-snug mb-2 hover:text-brand-600 transition-colors">
            {truncate(product.title)}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-brand-400 text-sm tracking-tighter">
            {stars.join("")}
          </span>
          <span className="text-xs text-stone-400">
            ({product.rating?.count ?? 0})
          </span>
        </div>

        {/* Price + button — pushed to bottom */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="font-semibold text-stone-900 text-lg">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAdd}
            className={`text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              added || inCart
                ? "bg-brand-100 text-brand-700"
                : "bg-stone-800 text-white hover:bg-stone-700"
            }`}
          >
            {added ? "Added ✓" : inCart ? "In Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
