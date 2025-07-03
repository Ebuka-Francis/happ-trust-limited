import Image from 'next/image';

export default function Products() {
   return (
      <div className="max-w-6xl mx-auto p-4">
         <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight text-center mb-15">
            {' '}
            Our Products
         </h3>
         <div className="flex items-center justify-center gap-5 flex-wrap">
            <div className=" w-[500px] h-auto sm:h-[300px]">
               <Image
                  src={'/dangote-Cement-1.jpg'}
                  alt={'dangote cement'}
                  width={500}
                  height={300}
                  className="object-cover"
               />
            </div>
            <div className=" w-[500px] h-auto sm:h-[300px]">
               <Image
                  src={'/dangote-Cement-1.jpg'}
                  alt={'dangote cement'}
                  width={500}
                  height={300}
                  className="object-cover"
               />
            </div>
            <div className=" w-[500px] h-auto sm:h-[300px]">
               <Image
                  src={'/dangote-Cement-1.jpg'}
                  alt={'dangote cement'}
                  width={500}
                  height={300}
                  className="object-cover"
               />
            </div>
         </div>
      </div>
   );
}
