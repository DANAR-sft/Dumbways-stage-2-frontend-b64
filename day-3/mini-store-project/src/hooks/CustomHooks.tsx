import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";

export const useCart = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
