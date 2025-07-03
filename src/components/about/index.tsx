import AboutUs from './AboutSection';

const aboutTypo = [
   {
      num: '1986',
      yrs: 'Year of establishment ',
   },
   {
      num: '282',
      yrs: 'Project Completed',
   },
   {
      num: '150',
      yrs: 'Professional Employees',
   },
   {
      num: '35',
      yrs: 'Business Partner',
   },
];

export default function About() {
   return (
      <div className="max-w-6xl mx-auto mt-10 relative p-4 ">
         <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight mb-15">
            About
         </h3>
         <div className="border-2 border-green-500 rounded-[20px] flex flex-col justify-evenly items-center sm:flex-row p-4 mb-10">
            {aboutTypo.map((item) => (
               <div key={item.num} className="border-b-2 border-green-500 ">
                  <p className="font-bold text-[25px] text-center">
                     {item.num}
                  </p>
                  <p>{item.yrs}</p>
               </div>
            ))}
         </div>
         <AboutUs />
      </div>
   );
}
