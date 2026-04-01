import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

// Pure reducer — easy to reason about
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find((i) => i.id === action.payload.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }

    case "REMOVE_ITEM":
      return state.filter((i) => i.id !== action.payload);

    case "UPDATE_QTY":
      return state.map((i) =>
        i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
      );

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cartItems, dispatch] = useReducer(cartReducer, []);

  const addToCart    = (product) => dispatch({ type: "ADD_ITEM", payload: product });
  const removeFromCart = (id)    => dispatch({ type: "REMOVE_ITEM", payload: id });
  const updateQuantity = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  };
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook — cleaner than importing useContext every time
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
