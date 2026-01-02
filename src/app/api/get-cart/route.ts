import { NextResponse } from "next/server";
import { headers } from "next/headers";

export async function GET() {
  const headerList = headers();
  const token = (await headerList).get("token");

  if (!token) {
    return NextResponse.json({ error: "Token is missing" }, { status: 401 });
  }

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token,
    },
    cache: "no-cache",
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
