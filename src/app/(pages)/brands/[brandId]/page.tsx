import AddToCart from "@/components/addToCart/AddToCart";
import MyStarIcon from "@/components/myStarIcon/myStarIcon";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BrandI, productI } from "@/interfaces";
import { Params } from "next/dist/server/request/params";
import Image from "next/image";
import Link from "next/link";

export default async function BrandDetails({ params }: { params: Params }) {
  const { brandId } = await params;
  const [brandResponse, productResponse] = await Promise.all([
    fetch(`https://ecommerce.routemisr.com/api/v1/brands/${brandId}`),
    fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`),
  ]);
  const { data: brand }: { data: BrandI } = await brandResponse.json();
  const { data: product }: { data: productI[] } = await productResponse.json();

  return <>
    <h1 className="text-3xl font-bold py-4 text-center"> {brand.name}</h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {product.map((brand) => (
        <div key={brand.id}>
          <Link href={`/products/${brand.id}`}>
            <Card className="hover:drop-shadow-2xl hover:duration-300 mb-12 h-screen">
              <CardHeader>
                <Image
                  src={brand.imageCover}
                  alt={brand.title}
                  width={300}
                  height={300}
                  className="w-full h-60"
                />
                <CardTitle>{brand.title}</CardTitle>
                <CardDescription>{brand.title}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between">
                  <div className="flex items-center">
                    <MyStarIcon />
                    <MyStarIcon />
                    <MyStarIcon />
                    <MyStarIcon />

                    <p>{brand.ratingsAverage}</p>
                  </div>
                  <p className="mt-2"><span className="font-semibold">{brand.price}</span>EGP </p>
                </div>
              </CardContent>

              <AddToCart productId={brand.id} />
            </Card>
          </Link>
        </div>
      ))}
    </div>
  </>

}
