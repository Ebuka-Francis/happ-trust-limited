import Image from 'next/image';
import VisitWarehouse from '../warehouse';

export default function OwnerComp() {
   return (
      <div className="max-w-6xl mx-auto ">
         <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight m-15 text-center ">
            Meet the face behind the business
         </h3>
         <div className=" flex-col lg:flex-row flex justify-between items-center">
            <div className=" w-[500px] h-auto sm:h-[300px] ">
               <Image
                  src={'/dangote-Cement-1.jpg'}
                  alt={'dangote cement'}
                  width={500}
                  height={300}
                  className="object-cover rounded-full"
               />
            </div>
            <div className=" max-w-[600px]">
               <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight mb-5">
                  Mrs ......
               </h3>
               <p className="text-[20px] font-medium">
                  The head of Thomas Adeoye and Sons Nigeria Limited, Mrs
                  Adeoye, is a visionary leader with a passion for quality and
                  excellence in the construction industry. With over 10 years of
                  experience, she has built a reputation for delivering
                  top-notch materials and exceptional service.
               </p>
            </div>
         </div>
         <VisitWarehouse />
      </div>
   );
}
