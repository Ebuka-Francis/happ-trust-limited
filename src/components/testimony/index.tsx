'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
   const [isVisible, setIsVisible] = useState(false);
   //  const [activeCard, setActiveCard] = useState<number | null>(null);

   useEffect(() => {
      setIsVisible(true);
   }, []);

   const testimonials = [
      {
         id: 1,
         text: 'Working with this team has been absolutely transformative for our business. Their attention to detail and innovative approach exceeded all our expectations. The results speak for themselves!',
         author: 'Sarah Johnson',
         title: 'CEO, TechStart Inc.',
         avatar: 'SJ',
         rating: 5,
      },
      {
         id: 2,
         text: "I've worked with many agencies before, but none compare to the level of professionalism and creativity I experienced here. They turned our vision into reality and then some.",
         author: 'Michael Rodriguez',
         title: 'Founder, Design Studio',
         avatar: 'MR',
         rating: 5,
      },
      {
         id: 3,
         text: 'The quality of work and speed of delivery was phenomenal. Our project was completed ahead of schedule without compromising on quality. Highly recommend!',
         author: 'Emily Liu',
         title: 'Marketing Director, Global Corp',
         avatar: 'EL',
         rating: 5,
      },
   ];

   interface FloatingShapeProps {
      className: string;
      delay?: number;
   }

   const FloatingShape: React.FC<FloatingShapeProps> = ({
      className,
      delay = 0,
   }) => (
      <div
         className={`absolute rounded-full bg-gray-100 opacity-30 ${className}`}
         style={{
            animationDelay: `${delay}s`,
            animationDuration: '6s',
            animation: 'float 6s ease-in-out infinite',
         }}
      />
   );

   return (
      <>
         <style jsx>{`
            @keyframes float {
               0%,
               100% {
                  transform: translateY(0px) rotate(0deg);
               }
               50% {
                  transform: translateY(-20px) rotate(180deg);
               }
            }

            @keyframes shine {
               0% {
                  transform: translateX(-100%);
               }
               100% {
                  transform: translateX(100%);
               }
            }

            .shine-effect {
               position: relative;
               overflow: hidden;
            }

            .shine-effect::before {
               content: '';
               position: absolute;
               top: 0;
               left: -100%;
               width: 100%;
               height: 100%;
               background: linear-gradient(
                  90deg,
                  transparent,
                  rgba(0, 0, 0, 0.1),
                  transparent
               );
               transition: left 0.5s;
            }

            .shine-effect:hover::before {
               left: 100%;
            }
         `}</style>

         <section className="relative min-h-screen bg-white py-20 px-4 overflow-hidden">
            {/* Floating Background Elements */}
            <FloatingShape className="w-72 h-72 top-20 left-10" delay={0} />
            <FloatingShape className="w-96 h-96 top-1/2 right-10" delay={2} />
            <FloatingShape className="w-64 h-64 bottom-32 left-1/3" delay={4} />

            {/* Subtle Pattern Overlay */}
            <div className="absolute inset-0 opacity-5">
               <div
                  className="absolute inset-0"
                  style={{
                     backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 0)`,
                     backgroundSize: '20px 20px',
                  }}
               />
            </div>

            <div className="max-w-6xl mx-auto relative ">
               {/* Header Section */}
               <div
                  className={`text-center mb-20 transition-all duration-1000 transform ${
                     isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-10 opacity-0'
                  }`}
               >
                  <h3 className="text-4xl font-bold text-black mb-8 leading-tight tracking-tight">
                     What Our Clients Say
                  </h3>

                  <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                     Real stories from real people who love our work and have
                     experienced transformative results with our solutions
                  </p>
               </div>

               {/* Testimonials Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                  {testimonials.map((testimonial, index) => (
                     <Card
                        key={testimonial.id}
                        className={`group relative bg-white border-2 border-gray-200 hover:border-green-500 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer shine-effect ${
                           isVisible
                              ? 'translate-y-0 opacity-100'
                              : 'translate-y-20 opacity-0'
                        }`}
                        style={{
                           transitionDelay: `${index * 150}ms`,
                        }}
                        // onMouseEnter={() => setActiveCard(testimonial.id)}
                        // onMouseLeave={() => setActiveCard(null)}
                     >
                        <CardContent className="p-8 relative z-10">
                           {/* Quote Icon */}
                           <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                              <Quote className="w-5 h-5 text-white" />
                           </div>

                           {/* Testimonial Text */}
                           <blockquote className="text-gray-800 text-[15px] leading-relaxed mb-8 italic group-hover:text-black transition-colors duration-300 font-light">
                              &quot;{testimonial.text}&quot;
                           </blockquote>

                           {/* Author Section */}
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-[15px] group-hover:scale-110 transition-all duration-300 shadow-lg">
                                 {testimonial.avatar}
                              </div>

                              <div className="flex-1">
                                 <h4 className="text-black font-semibold text-lg mb-1">
                                    {testimonial.author}
                                 </h4>
                                 <p className="text-gray-600 text-sm mb-3">
                                    {testimonial.title}
                                 </p>
                              </div>
                           </div>
                        </CardContent>
                     </Card>
                  ))}
               </div>
            </div>
         </section>
      </>
   );
};

export default TestimonialsSection;
