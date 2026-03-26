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

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  email: string;
  username: string;
  name: {
    firstname: string;
    lastname: string;
  };
  phone: string;
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
  };
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface CartState {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

export interface WishlistState {
  items: Product[];
}

export interface ProductsState {
  products: Product[];
  product: Product | null;
  categories: string[];
  loading: boolean;
  error: string | null;
  filters: {
    category: string;
    sortBy: string;
    priceRange: [number, number];
    searchQuery: string;
  };
}
