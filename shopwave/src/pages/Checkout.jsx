import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";

const PAYMENT_METHODS = [
  { value: "card",   label: "Credit / Debit Card",  icon: "💳" },
  { value: "paypal", label: "PayPal",                icon: "🅿️" },
  { value: "cod",    label: "Cash on Delivery",      icon: "💵" },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  address: "",
  city: "",
  phone: "",
  payment: "card",
};

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm]       = useState(INITIAL_FORM);
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Redirect if cart is empty and order hasn't just been placed
  if (cartItems.length === 0 && !submitted) {
    return (
      <div className="page-enter max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-6xl mb-6">🛒</p>
        <h2 className="font-heading text-3xl font-semibold text-stone-800 mb-3">
          Nothing to checkout
        </h2>
        <p className="text-stone-400 mb-8">Your cart is empty. Add some items first.</p>
        <Link to="/products" className="btn-primary">Browse Products →</Link>
      </div>
    );
  }

  // ── Success screen ──
  if (submitted) {
    return (
      <div className="page-enter max-w-xl mx-auto px-4 py-24 text-center">
        <div className="bg-white border border-stone-100 rounded-2xl p-10 shadow-sm">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="font-heading text-3xl font-semibold text-stone-800 mb-3">
            Order Placed!
          </h2>
          <p className="text-stone-500 mb-2">
            Thank you, <strong>{form.name}</strong>! Your order has been confirmed.
          </p>
          <p className="text-stone-400 text-sm mb-8">
            A confirmation will be sent to <strong>{form.email}</strong>.
          </p>
          <div className="bg-stone-50 rounded-xl p-4 mb-8 text-sm text-stone-600 text-left space-y-1">
            <p><span className="text-stone-400">Delivering to:</span> {form.address}, {form.city}</p>
            <p><span className="text-stone-400">Phone:</span> {form.phone}</p>
            <p><span className="text-stone-400">Payment:</span> {PAYMENT_METHODS.find(m => m.value === form.payment)?.label}</p>
          </div>
          <Link to="/" onClick={() => setSubmitted(false)} className="btn-primary block text-center">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  function validate() {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim())    e.city    = "City is required";
    if (!form.phone.trim())   e.phone   = "Phone is required";
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    clearCart();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="page-enter max-w-5xl mx-auto px-4 py-12">
      <h1 className="font-heading text-4xl font-semibold text-stone-800 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">

          {/* Contact info */}
          <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-stone-800 mb-5">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Full Name"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
              />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
              />
            </div>
          </div>

          {/* Shipping info */}
          <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-stone-800 mb-5">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Field
                  label="Street Address"
                  name="address"
                  placeholder="123 Main Street, Apt 4B"
                  value={form.address}
                  onChange={handleChange}
                  error={errors.address}
                />
              </div>
              <Field
                label="City"
                name="city"
                placeholder="New York"
                value={form.city}
                onChange={handleChange}
                error={errors.city}
              />
            </div>
          </div>

          {/* Payment method */}
          <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-stone-800 mb-5">Payment Method</h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                    form.payment === method.value
                      ? "border-stone-800 bg-stone-50"
                      : "border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={form.payment === method.value}
                    onChange={handleChange}
                    className="accent-stone-800"
                  />
                  <span className="text-xl">{method.icon}</span>
                  <span className="text-sm font-medium text-stone-700">{method.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full text-center text-sm py-4">
            Place Order →
          </button>
        </form>

        {/* ── Order summary ── */}
        <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm sticky top-24">
          <h2 className="font-heading text-xl font-semibold text-stone-800 mb-5">
            Order Summary
          </h2>

          <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-3 items-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-10 h-10 object-contain bg-stone-50 rounded-lg border border-stone-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-stone-600 truncate">{item.title}</p>
                  <p className="text-xs text-stone-400">Qty: {item.qty}</p>
                </div>
                <span className="text-xs font-semibold text-stone-700 shrink-0">
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="flex justify-between font-semibold text-stone-900 text-base pt-2 border-t border-stone-100">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Small reusable field component — keeps the form DRY
function Field({ label, name, value, onChange, error, type = "text", placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-stone-500 mb-1.5" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors ${
          error
            ? "border-red-300 focus:ring-red-200 bg-red-50"
            : "border-stone-200 focus:ring-stone-300 bg-white"
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
