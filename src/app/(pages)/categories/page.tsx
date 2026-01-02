import { CategoryI } from '@/interfaces'
import {
    Card,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import Link from 'next/link'

export default async function Categories() {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories')
    const { data: categories }: { data: CategoryI[] } = await response.json()
    console.log(categories)


    return <>
        <h1 className='text-3xl font-bold py-10 text-center'>Categories</h1>

        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 mb-12">
            {categories.map((categories) => <div key={categories._id}>
                <Link href={"/categories/" + categories._id}>
                    <Card className='hover:drop-shadow-2xl hover:duration-300'>
                        <CardHeader>
                            <Image src={categories.image} className='w-80 h-80' alt='' height={300} width={300} />
                            <CardTitle>{categories.name}</CardTitle>
                        </CardHeader>
                    </Card>
                </Link>
            </div>)}
        </div>
    </>

}
