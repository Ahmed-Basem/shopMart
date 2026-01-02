import { productI } from '@/interfaces';
import { Params } from 'next/dist/server/request/params'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import MyStarIcon from '@/components/myStarIcon/myStarIcon';
import ProductSlider from '@/components/productSlider/productSlider';
import AddToCart from '@/components/addToCart/AddToCart';

export default async function ProductDetails({ params }: { params: Params }) {
    let { productId } = await params
    console.log(productId);

    const response = await fetch('https://ecommerce.routemisr.com/api/v1/products/' + productId)
    const { data: product }: { data: productI } = await response.json()
    console.log(product);


    return <>
        <Card className='grid md:grid-cols-2 items-center w-2/4 mx-auto mt-16 mb-16'>
            <div>
                <ProductSlider images={product.images} altContent={product.title} />
            </div>
            <div>
                <CardHeader>
                    <CardDescription>{product.brand.name}</CardDescription>
                    <CardTitle>{product.title}</CardTitle>
                    <CardDescription>{product.description.split(' ', 1).join(' ')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <CardDescription>{product.category.name}</CardDescription>
                    <div className='flex gap-1 mt-15'>
                        <MyStarIcon />
                        <MyStarIcon />
                        <MyStarIcon />
                        <MyStarIcon />

                        <p>{product.ratingsAverage}</p>
                    </div>
                    <div className='mt-3 flex justify-between'>
                        <p className='font-bold'>{product.price}EGP</p>
                        <p className='font-bold'>Quantity:{product.quantity}</p>
                    </div>
                </CardContent>
                <div className='pt-6'>            
                        <AddToCart productId={product.id} />
                </div>

            </div>
        </Card>
    </>
}
