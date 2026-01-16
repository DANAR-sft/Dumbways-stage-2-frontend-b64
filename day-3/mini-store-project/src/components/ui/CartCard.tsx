import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CartType } from "@/types/products";
import { useCart } from "@/hooks/CustomHooks";
import { Minus, Plus, ShoppingCart, Trash } from "lucide-react";

export function CartCard() {
  const { cartItems, clearCart, updateQuantity, removeFromCart } = useCart();

  return (
    <>
      <div className="w-full md:w-[75%] border-b">
        <div className="flex flex-row justify-between mb-4">
          <h1 className="flex flex-row items-center md:text-3xl font-bold md:gap-3 gap-1">
            <ShoppingCart className="md:w-8 md:h-8" />
            Shopping Cart
          </h1>
          <p>{cartItems.length} items</p>
        </div>
      </div>
      <div className="md:w-[75%] w-full">
        <p
          className="font-bold hover:cursor-pointer self-start text-red-600"
          onClick={clearCart}
        >
          clear cart
        </p>
      </div>
      {cartItems.map((item: CartType) => (
        <Card
          key={item.id}
          className="flex flex-col w-full md:w-[75%] mx-auto "
        >
          <CardHeader className="md:flex md:flex-row md:justify-around">
            <div>
              <img
                src={item.image}
                alt={item.title}
                className="w-50 h-50 mx-auto object-contain "
              />
            </div>
            <CardTitle className="mt-10 md:w-[50%] text-start md:text-3xl font-bold">
              {item.title}
            </CardTitle>
            <div className="hidden md:block"></div>
          </CardHeader>
          <CardContent className="md:flex md:flex-row md:justify-end w-full gap-6">
            <p>${item.price}</p>
            <div className="hidden md:flex flex-row gap-4 items-center">
              <Minus
                className="w-4 h-4 hover:cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  updateQuantity(item.id, item.quantity - 1);
                }}
              />
              <p>{item.quantity}</p>
              <Plus
                className="w-4 h-4 hover:cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  updateQuantity(item.id, item.quantity + 1);
                }}
              />
            </div>
            <Trash
              className="hidden md:block w-4 h-4 self-center hover:cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                removeFromCart(item.id);
              }}
            />
          </CardContent>
          <CardFooter className="flex md:hidden flex-row gap-4 items-center">
            <Minus
              className="w-4 h-4 hover:cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                updateQuantity(item.id, item.quantity - 1);
              }}
            />
            <p>{item.quantity}</p>
            <Plus
              className="w-4 h-4 hover:cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                updateQuantity(item.id, item.quantity + 1);
              }}
            />
            <div>
              <Trash
                className="w-4 h-4 hover:cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromCart(item.id);
                }}
              />
            </div>
          </CardFooter>
        </Card>
      ))}
    </>
  );
}
