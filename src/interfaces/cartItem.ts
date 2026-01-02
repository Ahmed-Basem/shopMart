import { productI } from "./product";

export interface CartItemI {
  count: number;
  _id: string;
  product: productI;
  price: number;
}
