const BASE = "https://dummyjson.com";

// DummyJSON returns { products: [...], total, skip, limit }
// We normalize the shape to match what our components expect

function normalizeProduct(p) {
  return {
    id:          p.id,
    title:       p.title,
    description: p.description,
    price:       p.price,
    image:       p.thumbnail,           // DummyJSON uses "thumbnail"
    category:    p.category,
    rating: {
      rate:  p.rating ?? 0,
      count: p.stock  ?? 0,
    },
  };
}

export async function fetchProducts() {
  const res = await fetch(`${BASE}/products?limit=30`);
  if (!res.ok) throw new Error("Failed to load products");
  const data = await res.json();
  return data.products.map(normalizeProduct);
}

export async function fetchProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error("Product not found");
  const p = await res.json();
  return normalizeProduct(p);
}

export async function fetchCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) throw new Error("Failed to load categories");
  const data = await res.json();
  // DummyJSON returns array of { slug, name, url } objects
  return data.map((c) => (typeof c === "string" ? c : c.slug));
}

export async function fetchByCategory(category) {
  const res = await fetch(`${BASE}/products/category/${encodeURIComponent(category)}?limit=30`);
  if (!res.ok) throw new Error("Failed to load category");
  const data = await res.json();
  return data.products.map(normalizeProduct);
}
