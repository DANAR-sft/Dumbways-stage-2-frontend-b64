import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

type ProductsType = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export default function Product() {
  const [products, setProducts] = useState<ProductsType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductsType | null>(
    null
  );

  const fetchData = async () => {
    const res = await api.get("/products");
    try {
      setProducts(res.data);
    } catch (error) {
      console.log("Gagal fetch data product", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading)
    return <p className="text-center text-xl pt-10">Loading products...</p>;

  return (
    <>
      <div className="text-center p-10">
        <h1 className="font-bold text-2xl">Products Page</h1>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <Card className="shadow-md hover:shadow-lg transition" key={p.id}>
              <CardContent className="p-4 text-center">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-48 object-cover rounded-md mb-3"
                />
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="text-gray-500">{p.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
