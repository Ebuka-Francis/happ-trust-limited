'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Mail, MessageCircleMore } from 'lucide-react';

export default function Footer() {
   const currentYear = new Date().getFullYear();

   const handleWhatsAppClick = () => {
      const phoneNumber = '1234567890'; // Replace with your WhatsApp number
      const message = "Hi, I'd like to get more information!";
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
         message
      )}`;
      window.open(whatsappUrl, '_blank');
   };

   const handleEmailClick = () => {
      window.location.href = 'mailto:info@yourcompany.com'; // Replace with your email
   };

   return (
      <footer className="bg-gray-900 text-white">
         <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {/* Company Info */}
               <div className="space-y-4">
                  <div className=" w-[150px]">
                     <Image
                        src={'/white-Logo-preview.png'}
                        alt={'logo '}
                        width={200}
                        height={100}
                        className="object-cover"
                     />
                  </div>
                  {/* <h3 className="text-xl font-bold text-white">Your Company</h3> */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                     We provide high-quality products and exceptional service to
                     meet all your needs. Your satisfaction is our priority.
                  </p>
                  <div className="flex space-x-4">
                     {/* Social Media Icons */}
                     <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors"
                     >
                        <Facebook />
                     </a>
                     <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors"
                     >
                        <MessageCircleMore />
                     </a>
                     <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors"
                     >
                        <Instagram />
                     </a>
                     <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors"
                     >
                        <Mail />
                     </a>
                  </div>
               </div>

               {/* Quick Links */}
               <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">
                     Quick Links
                  </h3>
                  <ul className="space-y-2">
                     <li>
                        <Link
                           href="/"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Home
                        </Link>
                     </li>
                     <li>
                        <a
                           href="/about"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           About Us
                        </a>
                     </li>
                     <li>
                        <a
                           href="/products"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Products
                        </a>
                     </li>

                     <li>
                        <a
                           href="/contact"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Contact
                        </a>
                     </li>
                  </ul>
               </div>

               {/* Services */}
               <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">
                     Our Services
                  </h3>
                  <ul className="space-y-2">
                     <li>
                        <a
                           href="#"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Product Sales
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Delivery of product(cement)
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Block Supply
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                           Consultation of Engineers
                        </a>
                     </li>
                  </ul>
               </div>

               {/* Contact Info */}
               <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">
                     Contact Us
                  </h3>
                  <div className="space-y-3">
                     <div className="flex items-start space-x-3">
                        <svg
                           className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                        </svg>
                        <p className="text-gray-300 text-sm">
                           123 Business Street
                           <br />
                           Lagos, Nigeria
                        </p>
                     </div>

                     <div className="flex items-center space-x-3">
                        <svg
                           className="w-5 h-5 text-gray-400 flex-shrink-0"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                        <p className="text-gray-300 text-sm">
                           +234 801 234 5678
                        </p>
                     </div>

                     <div className="flex items-center space-x-3">
                        <svg
                           className="w-5 h-5 text-gray-400 flex-shrink-0"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                        <button
                           onClick={handleEmailClick}
                           className="text-gray-300 hover:text-white transition-colors text-sm text-left"
                        >
                           info@yourcompany.com
                        </button>
                     </div>

                     <button
                        onClick={handleWhatsAppClick}
                        className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm w-full justify-center"
                     >
                        <svg
                           className="w-4 h-4"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.569-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                        </svg>
                        <span>WhatsApp Us</span>
                     </button>
                  </div>
               </div>
            </div>
         </div>

         <div className="border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-6">
               <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  <p className="text-gray-400 text-sm">
                     © {currentYear} Happy trust Nigeria Limited. All rights
                     reserved.
                  </p>
                  <div className="flex space-x-6">
                     <a
                        href="/privacy"
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                     >
                        Privacy Policy
                     </a>
                     <a
                        href="/terms"
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                     >
                        Terms of Service
                     </a>
                     <a
                        href="/cookies"
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                     >
                        Cookie Policy
                     </a>
                  </div>
               </div>
            </div>
         </div>
      </footer>
   );
}
