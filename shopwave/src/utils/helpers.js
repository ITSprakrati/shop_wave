export function truncate(str, max = 45) {
  return str.length > max ? str.slice(0, max).trim() + "…" : str;
}

export function formatPrice(num) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(num);
}

export function starsArray(rating) {
  const full = Math.round(rating);
  return Array.from({ length: 5 }, (_, i) => (i < full ? "★" : "☆"));
}

// Handles both "men's clothing" and "mens-shirts" → "Mens Shirts"
export function formatCategory(str) {
  return str
    .replace(/-/g, " ")
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
