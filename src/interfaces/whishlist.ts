import { productI } from "./product";

export interface WishListI {
  status: string;
  message?: string;
  count: number;
  data: productI[];
}
