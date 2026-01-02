import { productI } from "@/interfaces";

export async function getAllProductsAction() {
  const productResponse = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products"
  );
  const { data: products }: { data: productI[] } = await productResponse.json();
  return products;
}
