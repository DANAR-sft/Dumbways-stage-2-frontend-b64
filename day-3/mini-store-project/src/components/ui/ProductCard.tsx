import React from "react";
import type { ProductCard } from "@/types/products";
import { ShoppingCart } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { useCart } from "@/hooks/CustomHooks";
import { Link } from "react-router-dom";

export function ProductCard({ id, name, price, image }: ProductCard) {
  const { addToCart, isAddingToCart } = useCart();
  const isLoading = isAddingToCart[id] || false;

  function handleAddToCart(e?: React.MouseEvent) {
    e?.stopPropagation();
    if (isLoading) return;

    addToCart({
      id,
      title: name,
      price,
      image,
      quantity: 1,
    });
  }

  return (
    <Card className="w-full lg:w-[18%] md:w-[40%] sm:w-[45%] my-8 overflow-hidden box-border">
      <Link to={`/products/${id}`}>
        <CardHeader>
          <img
            src={image}
            alt={name}
            className="w-50 h-50 mx-auto mb-8 object-contain "
          />
          <CardTitle>{name}</CardTitle>
        </CardHeader>
      </Link>
      <CardContent>
        <p>${price}</p>
      </CardContent>
      <CardFooter>
        <p
          className={`hover:cursor-pointer p-2 rounded-sm transition-colors ${
            isLoading
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "hover:bg-gray-100"
          }`}
          onClick={(e) => handleAddToCart(e)}
        >
          <ShoppingCart className="inline-block mr-2" />
          {isLoading ? "Adding..." : "Add to cart"}
        </p>
      </CardFooter>
    </Card>
  );
}
