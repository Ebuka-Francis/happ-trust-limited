import React from 'react';
import Header from '@/components/header';
import OwnerComp from '@/components/owner';

export default function Page() {
   return (
      <div>
         <Header title={'About Us'} />
         <OwnerComp />
      </div>
   );
}
