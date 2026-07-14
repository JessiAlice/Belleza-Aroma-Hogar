export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  image: string;
  rating: number;
  featured?: boolean;
  inStock: boolean;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  logo: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
