import { BrandI } from '@/interfaces'
import {
    Card,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import Link from 'next/link'

export default async function Brands() {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/brands')
    const { data: brands }: { data: BrandI[] } = await response.json()
    console.log(brands)


    return <>
        <h1 className='text-3xl font-bold py-10 text-center'>Brands</h1>

        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 mb-12">
            {brands.map((brand) => <div key={brand._id}>
                <Link href={"/brands/" + brand._id}>
                    <Card className='hover:drop-shadow-2xl hover:duration-300'>
                        <CardHeader>
                            <Image src={brand.image} className='w-full' alt='' height={300} width={300} />
                            <CardTitle>{brand.name}</CardTitle>
                        </CardHeader>
                    </Card>
                </Link>
            </div>)}
        </div>
    </>

}
