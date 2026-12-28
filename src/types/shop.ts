export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface CartItem extends Pick<Product, 'id' | 'title' | 'price' | 'image'> {
  quantity: number;
}

export type Theme = 'light' | 'dark';
