import { createContext } from "react";
import type { CartType } from "@/types/products";

interface CartContext {
  cartItems: CartType[];
  isAddingToCart: Record<number, boolean>;
  addToCart: (item: CartType) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  updateQuantity: (id: number, quantity: number) => void;
}

export const AuthContext = createContext<CartContext | null>(null);
