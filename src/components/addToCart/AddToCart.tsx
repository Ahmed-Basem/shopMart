'use client'
import React, { useContext, useState } from 'react'
import { CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { HeartIcon, Loader, ShoppingCartIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { cartContext } from '../context/cartContext'
import { addToCartActions } from '@/app/(pages)/products/_actions/AddToCart.Actions'
import AddToWishlist from '../addTOWishlist/addToWishlist'


export default function AddToCart({ productId }: { productId: string }) {

    const [isLoading, setIsLoading] = useState(false)
    const { getCart, setCartData } = useContext(cartContext)
    async function addProductToCart() {
        setIsLoading(true);
        const data = await addToCartActions(productId)
        setCartData(data);
        setIsLoading(false);
        data.status == "success" && toast.success("product added successfully to cart");
    }

    return <>
        <CardFooter className="gap-2">
            <Button onClick={addProductToCart} className="grow"> {isLoading ? <Loader className="animate-spin" /> : <ShoppingCartIcon />} Add to Cart </Button>
            <AddToWishlist productId={productId} />
        </CardFooter>
    </>
}














