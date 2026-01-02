"use server";
import { cookies } from "next/headers";

export async function removeCartItemAction(productId: string) {
  const token = (await cookies()).get("next-auth.session-token")?.value;

  if (!token) {
    return { status: "error", message: "Unauthorized" };
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: { token },
    }
  );

  return res.json();
}
