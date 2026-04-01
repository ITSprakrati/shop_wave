import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, fetchByCategory, fetchCategories } from "../utils/api";
import { formatCategory } from "../utils/helpers";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories]   = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [sort, setSort]               = useState("default");
  const [search, setSearch]           = useState("");

  // Load categories once
  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  // Reload products when category changes
  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetcher =
      activeCategory === "all"
        ? fetchProducts()
        : fetchByCategory(activeCategory);

    fetcher
      .then(setAllProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  function setCategory(cat) {
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  }

  // Client-side sort + search filter
  const visible = allProducts
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "price-asc")  return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating")     return b.rating.rate - a.rating.rate;
      return 0;
    });

  return (
    <div className="page-enter max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-heading text-4xl font-semibold text-stone-800 mb-1">All Products</h1>
      <p className="text-stone-400 text-sm mb-8">{allProducts.length} items available</p>

      {/* ── Filters row ── */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300 bg-white"
        />

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-stone-200 rounded-lg px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-stone-300"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* ── Category pills ── */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setCategory("all")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
            activeCategory === "all"
              ? "bg-stone-800 text-white border-stone-800"
              : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors capitalize ${
              activeCategory === cat
                ? "bg-stone-800 text-white border-stone-800"
                : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
            }`}
          >
            {formatCategory(cat)}
          </button>
        ))}
      </div>

      {/* ── Product grid ── */}
      {loading ? (
        <Spinner message="Fetching products..." />
      ) : error ? (
        <div className="text-center py-20 text-red-500">{error}</div>
      ) : visible.length === 0 ? (
        <div className="text-center py-20 text-stone-400">No products match your search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
