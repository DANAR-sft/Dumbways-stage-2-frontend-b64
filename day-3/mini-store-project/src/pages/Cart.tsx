import { CartCard } from "@/components/ui/CartCard";
import { useCart } from "@/hooks/CustomHooks";
import { ShoppingCart } from "lucide-react";

export function CartPage() {
  const { cartItems } = useCart();

  return (
    <div className="flex flex-col p-8 items-center gap-4">
      {cartItems.length === 0 ? (
        <p className="flex flex-col justify-center items-center text-5xl text-center mt-50">
          Your cart is empty
          <ShoppingCart className="w-30 h-30 mt-8" />
        </p>
      ) : (
        <CartCard />
      )}
    </div>
  );
}
