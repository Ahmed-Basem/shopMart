"use client";
import Loading from "@/app/loading";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { cartContext } from "@/components/context/cartContext";
import { CartI } from "@/interfaces";
import CheckOut from "@/components/checkOut/CheckOut";

export default function CartPage() {
  const { cartData, isLoading, getCart, setCartData } = useContext(cartContext);

  const { data: session, status } = useSession();
  const router = useRouter();

  const token = (session as any)?.token as string | undefined;

  const [removingId, setRemovingId] = useState<null | string>(null);
  const [updatingId, setUpdatingId] = useState<null | string>(null);
  const [isClearing, setIsClearing] = useState(false);

  const getImageSrc = (src?: string) => {
    if (!src || src.trim() === "") return "/placeholder.png";
    return src;
  };

  useEffect(() => {
    if (status === "authenticated") getCart();
  }, [status]);


  const ensureAuth = () => {
    if (!token) {
      toast.error("Please login first");
      router.push("/login");
      return null;
    }
    return token;
  };

  async function removeCartItem(productId: string) {
    const authToken = ensureAuth();
    if (!authToken) return;

    setRemovingId(productId);

    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        {
          method: "DELETE",
          headers: {
            token: authToken,
          },
        }
      );

      const data: CartI = await response.json();

      if (data.status === "success") {
        toast.success("Item removed from cart");
        setCartData(data as any);
      } else {
        toast.error((data as any)?.message || "Failed to remove item");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setRemovingId(null);
    }
  }

  async function updateItemQuantity(productId: string, count: number) {
    const authToken = ensureAuth();
    if (!authToken) return;

    setUpdatingId(productId);

    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        {
          method: "PUT",
          body: JSON.stringify({ count }),
          headers: {
            token: authToken,
            "Content-Type": "application/json",
          },
        }
      );

      const data: CartI = await response.json();

      if (data.status === "success") {
        toast.success("Product quantity updated successfully");
        setCartData(data as any);
      } else {
        toast.error((data as any)?.message || "Failed to update");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  }

  async function clearCart() {
    const authToken = ensureAuth();
    if (!authToken) return;

    setIsClearing(true);

    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/cart/",
        {
          method: "DELETE",
          headers: {
            token: authToken,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data?.message === "success") {
        setCartData(null);
        toast.success("Cart cleared");
      } else {
        toast.error(data?.message || "Failed to clear cart");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsClearing(false);
    }
  }

  if (status === "loading" || isLoading) return <Loading />;

  const items = Array.isArray(cartData?.data?.products)
    ? cartData!.data!.products
    : [];

  const itemsCount = cartData?.numOfCartItems ?? items.length;

  return (
    <>
      {itemsCount > 0 ? (
        <section className="bg-white">
          <div className="container mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-black text-center">Shopping Cart</h1>

            <p className="mt-1 text-sm text-slate-600 text-center">
              {itemsCount} items in your cart
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item: any) => (
                  <div
                    key={item._id}
                    className="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row"
                  >
                    <Image
                      src={getImageSrc(item?.product?.imageCover)}
                      alt={item?.product.title}
                      width={110}
                      height={110}
                      className="rounded-xl object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">
                        {item.product.title}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {item.product.brand?.name} •{" "}
                        {item.product.category?.name}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            disabled={
                              item.count === 1 ||
                              updatingId === item.product._id
                            }
                            onClick={() =>
                              updateItemQuantity(
                                item.product._id,
                                item.count - 1
                              )
                            }
                          >
                            -
                          </button>

                          <span>
                            {updatingId === item.product._id ? (
                              <Loader2 className="animate-spin" />
                            ) : (
                              item.count
                            )}
                          </span>

                          <button
                            disabled={updatingId === item.product._id}
                            onClick={() =>
                              updateItemQuantity(
                                item.product._id,
                                item.count + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeCartItem(item.product._id)}
                          disabled={removingId === item.product._id}
                          className="text-red-500 cursor-pointer"
                        >
                          {removingId === item.product._id && (
                            <Loader2 className="animate-spin inline mr-1" />
                          )}
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="rounded-2xl border p-5">
                  <h2 className="text-lg font-semibold">Order Summary</h2>

                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>EGP {cartData?.data?.totalCartPrice}</span>
                    </div>

                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>EGP {cartData?.data?.totalCartPrice}</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <Link href="/products">
                      <Button variant="outline" className="w-full">
                        Continue Shopping
                      </Button>
                    </Link>

                    {cartData?.cartId && <CheckOut cartId={cartData.cartId} />}
                  </div>
                </div>

                <Button
                  onClick={clearCart}
                  disabled={isClearing}
                  className="mt-4 w-full text-red-500"
                  variant="outline"
                >
                  {isClearing ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Trash2 className="mr-1" />
                  )}
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="flex h-[70vh] flex-col items-center justify-center">
          <h2 className="text-3xl font-semibold">Your cart is empty ...</h2>

          <Link href="/products">
            <Button className="mt-4">Add Products To Cart</Button>
          </Link>
        </div>
      )}
    </>
  );
}
