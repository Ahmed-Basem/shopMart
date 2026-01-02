"use client";
import React, { useContext } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Heart,
  LoaderCircleIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cartContext } from "../context/cartContext";
import { wishlistContext } from "../context/wishlistContext";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { cartData, isLoading: cartLoading } = useContext(cartContext);
  const { wishlistData, isLoading: wishLoading } = useContext(wishlistContext);
  const session = useSession();
  const isAuth = session.status === "authenticated";
  return (
    <>
      <nav className="bg-gray-100 text-2xl font-semibold py-3">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <h1>
              <Link href={"/"}>ShopMart</Link>
            </h1>

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/products">Products</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/brands">Brands</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/categories">Categories</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center">
              <div className="flex gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <UserIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {session.status === "authenticated" ? (
                      <>
                        <DropdownMenuItem asChild>
                          <Link href="/profile">Profile</Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className="text-red-500 cursor-pointer"
                          onClick={() => signOut({ callbackUrl: "/" })}
                        >
                          Logout
                        </DropdownMenuItem>
                      </>
                    ) : (
                      <>
                        <DropdownMenuItem asChild>
                          <Link href="/login">Login</Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem asChild>
                          <Link href="/register">Register</Link>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>

                <div className="relative">
                  {isAuth && (
                     <Link href={"/wishlist"}>
                    <Heart />
                    <Badge className="h-4 min-w-4 px-1 absolute -top-3 -end-2 rounded-full">
                      {wishLoading ? (
                        <LoaderCircleIcon className="w-3 h-3 animate-spin" />
                      ) : (
                        wishlistData?.count ?? 0
                      )}
                    </Badge>
                  </Link>
                  )}
                </div>

                <div className="relative">
                 {isAuth && (
                   <Link href={"/cart"}>
                    <ShoppingCartIcon />
                    <Badge className="h-4 min-w-4 px-1 absolute -top-3 -end-2 rounded-full">
                      {cartLoading ? (
                        <LoaderCircleIcon className="w-3 h-3 animate-spin" />
                      ) : (
                        cartData?.numOfCartItems ?? 0
                      )}
                    </Badge>
                  </Link>
                 )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
