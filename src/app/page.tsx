import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {

  return (
    <>
      <section className="flex min-h-96 items-center">
        <div className="mx-auto flex flex-col items-center gap-6 text-center">

          <h1 className="font-bold tracking-tight text-black sm:text-5xl lg:text-6xl">
            Welcome to ShopMart
          </h1>
          <p className="max-w-3xl text-black leading-relaxed sm:text-xl">
            Discover the latest technology, fashion, and lifestyle products.
            Quality guaranteed with fast shipping and excellent customer
            service.
          </p>
          <div className="mt-2 flex sm:flex-row sm:gap-4">
            <Link href="/products">
              <Button className="h-12 rounded-md bg-black px-8 text-base font-semibold text-white hover:bg-white hover:text-black border-2 hover:border-black">
                Shop Now
              </Button>
            </Link>

            <Link href="categories">
              <Button
                variant="outline"
                className="h-12 rounded-md bg-white px-8 text-base font-semibold text-black hover:bg-black hover:text-white border-2 border-black">
                Browse Categories
              </Button>
            </Link>

          </div>
        </div>
      </section>
    </>
  );
}
