import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, fetchCategories } from "../utils/api";
import { formatCategory } from "../utils/helpers";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";

// DummyJSON category slugs with matching icons
const CATEGORY_ICONS = {
  "smartphones":        "📱",
  "laptops":            "💻",
  "fragrances":         "🌸",
  "skincare":           "🧴",
  "groceries":          "🛒",
  "home-decoration":    "🏠",
  "furniture":          "🛋️",
  "tops":               "👕",
  "womens-dresses":     "👗",
  "womens-shoes":       "👠",
  "mens-shirts":        "👔",
  "mens-shoes":         "👟",
  "mens-watches":       "⌚",
  "womens-watches":     "⌚",
  "womens-bags":        "👜",
  "womens-jewellery":   "💍",
  "sunglasses":         "🕶️",
  "automotive":         "🚗",
  "motorcycle":         "🏍️",
  "lighting":           "💡",
  "beauty":             "💄",
  "sports-accessories": "⚽",
  "vehicle":            "🚗",
};

export default function Home() {
  const [featured, setFeatured]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [products, cats] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        setFeatured(products.slice(0, 6));
        setCategories(cats.slice(0, 8)); // show max 8 categories
      } catch (err) {
        console.error("Failed to load:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="page-enter">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 md:py-32 flex flex-col items-start gap-6">
          <span className="badge text-brand-300 bg-brand-900/40 border border-brand-700/30">
            New arrivals every week
          </span>
          <h1 className="font-heading text-5xl md:text-6xl font-semibold leading-tight max-w-xl">
            Shop What <br />
            <span className="text-brand-400">Matters.</span>
          </h1>
          <p className="text-stone-300 text-lg leading-relaxed max-w-md">
            Curated products across fashion, electronics, and accessories —
            all at prices that make sense.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link to="/products" className="btn-primary">
              Browse All Products →
            </Link>
            <Link
              to="/products"
              className="border border-stone-600 text-stone-300 px-6 py-3 rounded-lg font-medium hover:border-stone-400 hover:text-white transition-all duration-200"
            >
              View Categories
            </Link>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <p className="section-title">Shop by Category</p>
        <p className="text-stone-400 text-sm mb-8">Find exactly what you're looking for.</p>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-28 rounded-2xl bg-stone-200 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="card p-6 flex flex-col items-center gap-3 text-center group cursor-pointer"
              >
                <span className="text-4xl">{CATEGORY_ICONS[cat] ?? "🛍️"}</span>
                <span className="text-sm font-medium text-stone-700 group-hover:text-stone-900 transition-colors capitalize">
                  {formatCategory(cat.replace(/-/g, " "))}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ── Featured Products ── */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-title">Featured Products</p>
            <p className="text-stone-400 text-sm">Handpicked for you</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">
            View all →
          </Link>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* ── Banner CTA ── */}
      <section className="bg-brand-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-3xl font-semibold mb-2">Ready to refresh your wardrobe?</h2>
            <p className="text-brand-100">New deals every week. Free returns. No questions asked.</p>
          </div>
          <Link
            to="/products"
            className="bg-white text-brand-600 px-8 py-3 rounded-lg font-semibold hover:bg-brand-50 transition-colors whitespace-nowrap"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}
