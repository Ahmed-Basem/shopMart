"use server";
import { getUserToken } from "@/app/Helper/getUserToken";
import { CartI } from "@/interfaces";

export async function clearCartAction() {
  const token = await getUserToken();

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "DELETE",
    headers: {
      token: token!,
    },
  });
  const data: CartI = await response.json();
  return data;
}
