import { Button } from '../ui/button';
import Image from 'next/image';

export default function AboutUs() {
   return (
      <div className="flex flex-col justify-between items-center gap-5 lg:flex-row lg:gap-0 ">
         <div className="flex flex-col gap-8 items-start">
            <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
               About us
            </h3>
            <p className="max-w-[550px]">
               At Happy Trust Nig LTD, we’re committed to building the
               future—one block at a time. As a trusted supplier of quality
               building materials in Nigeria, we serve contractors, builders,
               and homeowners with reliable products like cement, steel, roofing
               sheets, plumbing supplies, and electrical fittings. Whether
               you&apos;re building, renovating, or developing, we’re your
               dependable partner every step of the way. With experience,
               dedication, and a passion for excellence, we don’t just supply
               materials — we help build dreams.
            </p>
            <Button className="bg-green-500">Know more</Button>
         </div>
         <div className="relative w-auto sm:w-[500px] h-auto sm:h-[400px] mx-auto">
            <div className=" sm:absolute sm:top-0 sm:right-0 w-auto sm:w-[400px] h-auto sm:h-[200px] mb-5  sm:mb-0">
               <Image
                  src={'/dangote-Cement-1.jpg'}
                  alt={'scaffolding'}
                  width={400}
                  height={200}
                  className="object-cover"
               />
            </div>
            <div className=" sm:absolute sm:bottom-0 sm:left-0 w-auto sm:w-[400px] h-auto sm:h-[300px]">
               <Image
                  src={'/dangote-Cement-1.jpg'}
                  alt={'crane'}
                  width={400}
                  height={300}
                  className="object-cover"
               />
            </div>
         </div>
      </div>
   );
}
