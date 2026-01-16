import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Product } from "@/types/products";
import { ProductCard } from "@/components/ui/ProductCard";

export const getData = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  return data;
};

export function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  async function filterBySearchTerm(searchTerm: string) {
    const term = searchTerm.trim().toLowerCase();

    if (term === "") {
      setProducts(allProducts);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);

    // Simulate API search delay
    setTimeout(() => {
      const filteredProducts = allProducts.filter((product) =>
        product.title.toLowerCase().includes(term)
      );

      setProducts(filteredProducts);
      setIsSearching(false);

      if (filteredProducts.length === 0) {
        alert("Product not found");
        window.location.reload();
      }
    }, 300);
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const data = await getData();
        setProducts(data);
        setAllProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        alert("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      filterBySearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  return (
    <>
      <div className="flex justify-center w-full border-b px-1 py-4 box-border">
        <div className="flex flex-row justify-center items-center w-fit gap-1">
          <Input
            name="search"
            type="text"
            className="w-80"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                filterBySearchTerm(searchTerm);
              }
            }}
          />
          <Search
            className="hover:cursor-pointer"
            onClick={() => filterBySearchTerm(searchTerm)}
          />
        </div>
      </div>
      <div className="flex flex-row flex-wrap gap-4 justify-center py-8 px-8 w-full box-border">
        {isLoading ? (
          <div className="w-full text-center py-8">
            <p className="text-lg">Loading products...</p>
          </div>
        ) : isSearching ? (
          <div className="w-full text-center py-8">
            <p className="text-lg">Searching...</p>
          </div>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.title}
              price={product.price}
              image={product.image}
            />
          ))
        )}
      </div>
    </>
  );
}
