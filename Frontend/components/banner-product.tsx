import Link from "next/link";
import { buttonVariants } from "./ui/button";

const BannerProduct = () => {
    return (
        <>
            <div className="mt-4 text-center">
                <p>Endulza cada momento especial</p>
                <h4 className="mt-2 text-5xl font-extrabold uppercase">Rica Mantequilla</h4>
                <p className="my-2 text-lg">Postres artesanales hechos con amor</p>
                <Link href="/category/tortas" className={buttonVariants()}>Ver productos</Link>
            </div>
          <div className="h-[350px] lg:h-[500px] bg-contain bg-no-repeat bg-center bg-[url('/image.png')] bg-pink-100 mt-5" />
        </>
    );
}

export default BannerProduct;