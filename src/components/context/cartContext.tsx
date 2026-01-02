"use client";

import { CartI } from "@/interfaces";
import { createContext, ReactNode, useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

type CartContextType = {
  cartData: CartI | null;
  setCartData: (value: CartI | null) => void;
  isLoading: boolean;
  error: string | null;
  getCart: () => Promise<void>;
  clearCartLocal: () => void;
};

export const cartContext = createContext<CartContextType>({
  cartData: null,
  setCartData: () => {},
  isLoading: false,
  error: null,
  getCart: async () => {},
  clearCartLocal: () => {},
});

export default function CartContextProvider({ children }: { children: ReactNode }) {
  const [cartData, setCartData] = useState<CartI | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: session, status } = useSession();
  const token = (session as any)?.token as string | undefined;

  const clearCartLocal = () => {
    setCartData(null);
    setError(null);
  };

  const getCart = useCallback(async () => {
    if (status !== "authenticated" || !token) {
      setCartData(null);
      setError(null);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch("/api/get-cart", {
        method: "GET",
        headers: {
          token: token,
        },
        cache: "no-cache",
      });

      if (response.status === 401) {
        setCartData(null);
        setError("Unauthorized");
        return;
      }

      if (!response.ok) {
        setCartData(null);
        setError("Failed to fetch cart");
        return;
      }

      const data: CartI = await response.json();

      if ((data as any)?.status && data.status !== "success") {
        setCartData(null);
        setError((data as any)?.message || "Cart fetch failed");
        return;
      }

      setCartData(data);
    } catch (err) {
      console.log("Cart Fetch Error:", err);
      setCartData(null);
      setError("Network error");
    } finally {
      setIsLoading(false);
    }
  }, [status, token]);

  useEffect(() => {
    if (status === "authenticated") {
      getCart();
    } else {
      clearCartLocal();
    }
  }, [status, getCart]);

  return (
    <cartContext.Provider
      value={{
        cartData,
        setCartData,
        isLoading,
        error,
        getCart,
        clearCartLocal,
      }}
    >
      {children}
    </cartContext.Provider>
  );
}
