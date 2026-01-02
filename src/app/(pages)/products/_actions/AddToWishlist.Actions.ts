"use server";
import { getUserToken } from "@/app/Helper/getUserToken";

export async function addToWishlistAction(productId: string) {
  const token = await getUserToken();

  if (!token) {
    return { status: "error", message: "Unauthorized" };
  }

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      method: "POST",
      headers: {
        token,
        "content-type": "application/json",
      },
      body: JSON.stringify({ productId }),
    }
  );

  return response.json();
}
