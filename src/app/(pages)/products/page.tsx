import React from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { productI } from '@/interfaces'
import Image from 'next/image'
import MyStarIcon from '@/components/myStarIcon/myStarIcon'
import Link from 'next/link'
import AddToCart from '@/components/addToCart/AddToCart'

export default async function Products() {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/products')
    const { data: products }: { data: productI[] } = await response.json()
    console.log(products)


    return <>
        <h1 className='text-3xl font-bold py-10 text-center'>Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 mb-12">
            {products.map((product) => <div key={product.id}>
                <Card className='hover:drop-shadow-2xl hover:duration-300'>
                    <Link href={'/products/' + product._id}>
                        <CardHeader>
                            <Image src={product.imageCover} className='w-full' alt='' height={300} width={300} />
                            <CardDescription>{product.brand.name}</CardDescription>
                            <CardTitle>{product.title.split(' ', 2).join(' ')}</CardTitle>
                            <CardDescription>{product.category.name}</CardDescription>
                        </CardHeader>

                        <CardContent className='flex justify-between'>
                            <div className='flex'>
                                <MyStarIcon />
                                <MyStarIcon />
                                <MyStarIcon />
                                <MyStarIcon />

                                <p>{product.ratingsAverage}</p>
                            </div>

                            <div>
                                <p className='font-bold'>{product.price}EGP</p>
                            </div>
                        </CardContent>
                    </Link>
                    <AddToCart productId={product.id} />
                </Card>
            </div>)}
        </div>
    </>

}
