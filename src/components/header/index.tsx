'use client';
import { Facebook, Instagram, Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';
import VideoBackground from './ResponsiveVideoBackground';
import Image from 'next/image';

interface HeaderProps {
   title: string;
}

export default function Header({ title }: HeaderProps) {
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
   };

   return (
      <div className="min-h-screen bg-gray-900">
         <VideoBackground
            src="/index-video.mp4"
            className="h-screen"
            overlayColor="bg-black"
            overlayOpacity={0.7}
         >
            <nav className="fixed top-0 px-4 bg-black/50 text-white flex justify-between items-center border-b border-gray-500 w-[100%] z-50">
               <div className="w-[120px]">
                  <Image
                     src={'/white-Logo-preview.png'}
                     alt={'logo '}
                     width={200}
                     height={100}
                     className="object-cover"
                  />
               </div>

               {/* Desktop Menu */}
               <ul className="hidden space-x-4 md:flex">
                  <li>
                     <a href="#" className="hover:text-gray-300 font-bold">
                        Home
                     </a>
                  </li>
                  <li>
                     <a href="#" className="hover:text-gray-300 font-bold">
                        About
                     </a>
                  </li>
                  <li>
                     <a href="#" className="hover:text-gray-300 font-bold">
                        Products
                     </a>
                  </li>
                  <li>
                     <a href="#" className="hover:text-gray-300 font-bold">
                        Contact
                     </a>
                  </li>
               </ul>

               {/* Desktop Social Icons */}
               <div className="hidden lg:flex gap-3 items-center">
                  <Instagram className="w-[17px]" />
                  <Facebook className="w-[17px]" />
                  <Mail className="w-[17px]" />
               </div>

               {/* Mobile Menu Button */}
               <button
                  onClick={toggleMenu}
                  className="md:hidden p-2 hover:bg-white/10 rounded-md transition-colors"
                  aria-label="Toggle menu"
               >
                  {isMenuOpen ? (
                     <X className="w-6 h-6" />
                  ) : (
                     <Menu className="w-6 h-6" />
                  )}
               </button>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
               <div className="fixed inset-0 bg-black/90 z-40 md:hidden">
                  <div className="flex flex-col items-center justify-center h-full space-y-8">
                     <ul className="space-y-6 text-center">
                        <li>
                           <a
                              href="#"
                              className="text-white text-2xl font-bold hover:text-gray-300 transition-colors"
                              onClick={toggleMenu}
                           >
                              Home
                           </a>
                        </li>
                        <li>
                           <a
                              href="#"
                              className="text-white text-2xl font-bold hover:text-gray-300 transition-colors"
                              onClick={toggleMenu}
                           >
                              About
                           </a>
                        </li>
                        <li>
                           <a
                              href="#"
                              className="text-white text-2xl font-bold hover:text-gray-300 transition-colors"
                              onClick={toggleMenu}
                           >
                              Products
                           </a>
                        </li>
                        <li>
                           <a
                              href="#"
                              className="text-white text-2xl font-bold hover:text-gray-300 transition-colors"
                              onClick={toggleMenu}
                           >
                              Contact
                           </a>
                        </li>
                     </ul>

                     {/* Mobile Social Icons */}
                     <div className="flex gap-6 items-center pt-8">
                        <Instagram className="w-6 h-6 text-white hover:text-gray-300 transition-colors" />
                        <Facebook className="w-6 h-6 text-white hover:text-gray-300 transition-colors" />
                        <Mail className="w-6 h-6 text-white hover:text-gray-300 transition-colors" />
                     </div>
                  </div>
               </div>
            )}

            <div className="flex flex-col items-center justify-center h-[inherit] text-white text-center p-4 max-w-6xl mx-auto">
               <h1 className="text-3xl sm:text-5xl font-bold mb-4">{title}</h1>
               <p className="text-xl mb-4 max-w-[500px]">
                  We don&apos;t just build houses — we create lasting homes with
                  expert care, premium materials, and a relentless focus on
                  precision and customer satisfaction.
               </p>

               <div className="h-[244px] sm:-[200px] w-[350px] sm:w-[400px]">
                  <Image
                     src={'/output-onlinepngtools (1).png'}
                     alt={'material image '}
                     width={400}
                     height={200}
                     className="invert-[60%] object-cover"
                  />
               </div>
            </div>
         </VideoBackground>
      </div>
   );
}
