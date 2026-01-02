'use client';
import { Heart } from 'lucide-react';
import React, { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import { wishlistContext } from '../context/wishlistContext';
import { addToWishlistAction } from '@/app/(pages)/products/_actions/AddToWishlist.Actions';

export default function AddToWishlist({ productId }: { productId: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const { getWishlist, setWishlistData, wishlistData } = useContext(wishlistContext);
    const isLiked = wishlistData?.data?.some((p: any) => p._id === productId) ?? false;

    async function addProductToWishlist() {
        if (isLiked) {
            toast('Product is already in wishlist');
            return;
        }

        setIsLoading(true);

        try {
            const data = await addToWishlistAction(productId);

            if (data?.status === 'success') {
                toast.success('Product added successfully to wishlist');
                await getWishlist();
            } else {
                toast.error(data?.message || 'Failed to add product');
            }
        } catch (err) {
            console.error(err);
            toast.error('Something went wrong');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Heart
            onClick={addProductToWishlist}
            className={`cursor-pointer ${isLiked ? 'text-red-500 fill-red-500' : ''} ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
        />
    );
}
