import Header from '@/components/header';
import About from '@/components/about';
import Products from '@/components/products';
import TestimonialsSection from '@/components/testimony';
import SubFooter from '@/components/footer/SubFooter';
// import Footer from '@/components/footer';

export default function Home() {
   return (
      <>
         <Header title={'  Where Materials meets quality'} />
         <About />
         <Products />
         <TestimonialsSection />
         <SubFooter />
         {/* <Footer /> */}
      </>
   );
}
