import AddToCart from "@/components/addToCart/AddToCart";
import MyStarIcon from "@/components/myStarIcon/myStarIcon";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { CategoryI, productI } from "@/interfaces";
import { Params } from "next/dist/server/request/params";
import Image from "next/image";

export default async function categoryDetails({ params }: { params: Params }) {
    const { categoryId } = await params;

    const [categoryRes, productRes] = await Promise.all([
        fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`),
        fetch(`https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`),
    ]);

    const { data: category }: { data: CategoryI } = await categoryRes.json();
    const { data: product }: { data: productI[] } = await productRes.json();

    return (
        <>
            <h1 className="text-3xl font-bold py-4 text-center">{category?.name}</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
                {product.map((item) => (
                    <div key={item._id} className="h-full">
                        <Card className="h-full flex flex-col hover:shadow-xl">

                            <div className="w-full ">
                                <Image
                                    src={item.imageCover}
                                    alt={item.title}
                                    width={300}
                                    height={300}
                                    className="w-full h-80" />
                            </div>

                            <CardHeader className="flex-1">
                                <CardTitle className="line-clamp-2">
                                    {item.title.split(' ', 1).join(' ')}
                                </CardTitle>
                                <CardDescription className="line-clamp-2">
                                    {item.description.split(' ', 1).join(' ') || item.title}
                                </CardDescription>
                            </CardHeader>

                            <CardContent>
                                <div className="flex justify-between">
                                    <div className="flex">
                                        <MyStarIcon />
                                        <MyStarIcon />
                                        <MyStarIcon />
                                        <MyStarIcon />
                                        <span>{item.ratingsAverage}</span>
                                    </div>
                                    <p> <span className="font-semibold ms-1">{item.price} </span>EGP</p>
                                </div>
                            </CardContent>

                                <AddToCart productId={item._id} />
                            
                        </Card>
                    </div>
                ))}
            </div>
        </>
    );
}
