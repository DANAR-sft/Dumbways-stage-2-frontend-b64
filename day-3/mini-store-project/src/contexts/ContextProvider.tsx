import { useState, useRef } from "react";
import type { CartType } from "@/types/products";
import { AuthContext } from "./AuthContext";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartType[]>([]);
  const [isAddingToCart, setIsAddingToCart] = useState<Record<number, boolean>>(
    {}
  );

  const rollbackRef = useRef<CartType[] | null>(null);
  const alertTimestamps = useRef<Record<number, number>>({});

  const showAlertOnce = (id: number, msg = "Stock limit reached") => {
    const now = Date.now();
    if (now - (alertTimestamps.current[id] || 0) < 1000) return;
    alertTimestamps.current[id] = now;
    alert(msg);
  };

  const simulateServerCheck = (id: number, qty: number) =>
    new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (qty > 4) reject(new Error("stock"));
        else resolve();
      }, 1000);
    });

  const handleAddToCart = async (item: CartType) => {
    const existing = cart.find((ci) => ci.id === item.id);
    if (existing) {
      alert("Item already in cart");
      return;
    }

    if (isAddingToCart[item.id]) return; // Prevent double clicks

    setIsAddingToCart((prev) => ({ ...prev, [item.id]: true }));

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      const newItem: CartType = {
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
        quantity: 1,
      };

      setCart((prev) => [newItem, ...prev]);
      alert("Item added to cart");
    } catch (error) {
      alert("Failed to add item to cart");
    } finally {
      setIsAddingToCart((prev) => ({ ...prev, [item.id]: false }));
    }
  };

  const removeFromCart = (id: number) => {
    setCart((cartitem) => cartitem.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateQuantity = async (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    rollbackRef.current = cart;

    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );

    try {
      await simulateServerCheck(id, quantity);
      rollbackRef.current = null;
    } catch (err) {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: 4 } : item))
      );
      showAlertOnce(id, "Stock limit reached");
      rollbackRef.current = null;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        cartItems: cart,
        isAddingToCart,
        addToCart: handleAddToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
