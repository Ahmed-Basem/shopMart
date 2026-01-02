"use server";
import { getUserToken } from "@/app/Helper/getUserToken";
import { AddressResponseI } from "@/interfaces/address";

export async function getAddressAction() {
  const token = await getUserToken();
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/addresses",
    {
      headers: {
        token: token!,
      },
    }
  );
  const data: AddressResponseI = await response.json();
  return data;
}
