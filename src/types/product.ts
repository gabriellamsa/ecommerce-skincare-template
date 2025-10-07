export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  ingredients: string[];
  benefits: string[];
  category: string;
  inStock?: boolean;
  stripeProductId?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}
