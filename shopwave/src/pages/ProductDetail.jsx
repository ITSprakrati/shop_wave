import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProduct } from "../utils/api";
import { formatPrice, starsArray, formatCategory } from "../utils/helpers";
import { useCart } from "../context/CartContext";
import Spinner from "../components/Spinner";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [qty, setQty]         = useState(1);
  const [added, setAdded]     = useState(false);

  const inCart = cartItems.some((i) => i.id === product?.id);

  useEffect(() => {
    setLoading(true);
    fetchProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAdd() {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (loading) return <Spinner message="Loading product..." />;
  if (error)   return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!product) return null;

  const stars = starsArray(product.rating.rate);

  return (
    <div className="page-enter max-w-5xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-stone-400 mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-stone-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-stone-600 transition-colors">Products</Link>
        <span>/</span>
        <Link
          to={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-stone-600 transition-colors capitalize"
        >
          {formatCategory(product.category)}
        </Link>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* ── Image ── */}
        <div className="bg-stone-50 rounded-2xl p-10 flex items-center justify-center aspect-square border border-stone-100">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain drop-shadow-sm"
          />
        </div>

        {/* ── Details ── */}
        <div>
          <span className="badge mb-4 capitalize">{formatCategory(product.category)}</span>

          <h1 className="font-heading text-3xl font-semibold text-stone-900 leading-snug mb-4">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-brand-400 text-lg tracking-tighter">
              {stars.join("")}
            </span>
            <span className="text-sm text-stone-400">
              {product.rating.rate} / 5 ({product.rating.count} reviews)
            </span>
          </div>

          {/* Price */}
          <p className="text-4xl font-bold text-stone-900 mb-6">
            {formatPrice(product.price)}
          </p>

          {/* Description */}
          <p className="text-stone-500 text-sm leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Qty + add to cart */}
          <div className="flex items-center gap-4 mb-4">
            {/* Quantity selector */}
            <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-3 text-stone-600 hover:bg-stone-100 transition-colors text-lg"
              >
                −
              </button>
              <span className="px-5 py-3 text-sm font-medium text-stone-800 border-x border-stone-200">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-3 text-stone-600 hover:bg-stone-100 transition-colors text-lg"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`flex-1 py-3 px-6 rounded-lg font-medium text-sm transition-all duration-200 ${
                added
                  ? "bg-brand-500 text-white"
                  : "bg-stone-800 text-white hover:bg-stone-700 active:scale-95"
              }`}
            >
              {added ? "Added to cart ✓" : inCart ? "Add More to Cart" : "Add to Cart"}
            </button>
          </div>

          <Link
            to="/cart"
            className="block text-center btn-outline text-sm mt-3"
          >
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
