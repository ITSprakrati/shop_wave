import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <p className="font-heading text-xl font-semibold text-white mb-3">
            Shop<span className="text-brand-400">Wave</span>
          </p>
          <p className="text-sm leading-relaxed">
            A curated collection of quality products at honest prices.
            Built with React + Tailwind.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-sm font-semibold text-stone-300 uppercase tracking-widest mb-4">
            Quick Links
          </p>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/products", label: "All Products" },
              { to: "/cart", label: "Your Cart" },
              { to: "/checkout", label: "Checkout" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal / info */}
        <div>
          <p className="text-sm font-semibold text-stone-300 uppercase tracking-widest mb-4">
            Info
          </p>
          <ul className="space-y-2 text-sm">
            <li>Powered by <span className="text-stone-300">Fake Store API</span></li>
            <li>Built with React + Vite</li>
            <li>Styled with Tailwind CSS</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 text-center py-5 text-xs text-stone-600">
        © {new Date().getFullYear()} ShopWave — Demo Project
      </div>
    </footer>
  );
}
