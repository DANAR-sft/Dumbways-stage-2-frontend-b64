export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartType {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ProductCard {
  id: number;
  name: string;
  price: number;
  image: string;
}
