import { useCart } from "@/hooks/CustomHooks";
import { useParams } from "react-router-dom";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Product } from "@/types/products";
import { useEffect, useState } from "react";
import { getData } from "./Product";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [productDetail, setProductDetail] = useState<Product[]>([]);

  useEffect(() => {
    getData().then((data) => {
      setProductDetail(data);
    });
  }, []);

  const itemById = productDetail.find((item) => item.id === Number(id));

  const { addToCart } = useCart();

  const handleAdd = () => {
    if (!itemById) return;
    addToCart({
      id: itemById.id,
      title: itemById.title,
      price: itemById.price,
      image: itemById.image,
      quantity: 1,
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 md:mt-40 mt-10">
      <Card className="w-full ">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8 px-4 py-6">
          <div className="flex-shrink-0 flex justify-center">
            <img
              src={itemById?.image}
              alt={itemById?.title}
              className="w-40 h-40 md:w-64 md:h-64 object-contain"
            />
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <CardTitle className="text-lg md:text-2xl">
                {itemById?.title}
              </CardTitle>
              <CardDescription className="mt-2 text-sm text-muted-foreground">
                {itemById?.category}
              </CardDescription>
              <p className="mt-3 text-sm text-gray-700">
                {itemById?.description}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <p className="text-lg font-semibold">${itemById?.price}</p>
              <div className="ml-auto">
                <button
                  className="bg-black text-white px-4 py-2 rounded"
                  onClick={handleAdd}
                  disabled={!itemById}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
