'use client';
import React, { useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { Trash } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';

import { wishlistContext } from '@/components/context/wishlistContext';
import { removeWishlistItemAction } from '../products/_actions/RemoveWishlist.Actions';
import AddToCart from '@/components/addToCart/AddToCart';
import MyStarIcon from '@/components/myStarIcon/myStarIcon';
import Loading from '@/app/loading';

export default function Wishlist() {
    const { wishlistData, isLoading, getWishlist } = useContext(wishlistContext);
    const [removingId, setRemovingId] = useState<string | null>(null);

    useEffect(() => {
        getWishlist();
    }, []);

    async function removeWishlistItem(productId: string) {
        setRemovingId(productId);
        const data = await removeWishlistItemAction(productId);

        if (data.status === 'success') {
            toast.success('Product removed from wishlist');
            await getWishlist();
        } else {
            toast.error(data.message || 'Failed to remove product');
        }

        setRemovingId(null);
    }

    if (isLoading) return <Loading />;

    const products = Array.isArray(wishlistData?.data) ? wishlistData.data : [];

    if (!wishlistData || wishlistData.count === 0 || products.length === 0) {
        return (
            <div className="flex min-h-[75vh] items-center justify-center flex-col gap-5">
                <h2 className="text-3xl font-semibold">Your wishlist is empty ...</h2>
                <Link href="/products">
                    <Button>Add products to your wishlist</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
            {products.map((product: any) => (
                <Card key={product._id} className="relative flex flex-col">
                    <Link href={`/products/${product._id}`} className="flex-1">
                        {product.imageCover && (
                            <Image
                                src={product.imageCover}
                                width={300}
                                height={300}
                                alt={product.title}
                                className="w-full h-72 object-cover rounded-t-xl"
                            />
                        )}

                        <CardHeader>
                            <CardDescription>{product.brand?.name}</CardDescription>
                            <CardTitle className="text-lg">
                                {product.title?.split(' ', 3).join(' ')}
                            </CardTitle>
                            <CardDescription>{product.category?.name}</CardDescription>
                        </CardHeader>

                        <CardContent>
                            <div className="flex items-center gap-1">
                                <MyStarIcon />
                                <MyStarIcon />
                                <MyStarIcon />
                                <MyStarIcon />
                                <span className="ml-2 text-sm">{product.ratingsAverage || 0}</span>
                            </div>
                        </CardContent>
                    </Link>

                    <div className="flex items-center justify-between px-4 pb-4 mt-auto">
                        <AddToCart productId={product._id} />
                        <Trash
                            onClick={() => removeWishlistItem(product._id)}
                            className={`cursor-pointer text-red-500 hover:text-red-600 ${removingId === product._id ? 'opacity-50 pointer-events-none' : ''
                                }`}
                        />
                    </div>
                </Card>
            ))}
        </div>
    );
}
