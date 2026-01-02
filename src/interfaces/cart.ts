import { CartItemI } from "./cartItem";

export interface CartI {
  status: string;
  message?: string;
  numOfCartItems: number;
  cartId: string;
  data: DataI;
}

export interface DataI {
  _id: string;
cartOwner: string;
  products: CartItemI[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  totalCartPrice: number;
}

