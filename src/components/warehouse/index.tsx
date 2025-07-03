export default function VisitWarehouse() {
   return (
      <div className="max-w-6xl mx-auto p-6 ">
         <div className="mb-6">
            <h4 className="font-semibold text-xl mb-4">Find Us Here</h4>
            <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
               <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952912260219!2d3.375295315570393!3d6.5276316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%20Island%2C%20Lagos%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1623840321456!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Warehouse Location"
               ></iframe>
            </div>
         </div>

         <div className="mb-8 ">
            <h3 className="scroll-m-20 text-4xl font-semibold tracking-tight mb-4">
               Visit Our Warehouse
            </h3>
            <p className="text-lg text-gray-600 mb-6">
               Give us a call or send us a message on WhatsApp on any of these
               numbers
            </p>

            {/* Contact Information */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
               <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-xl mb-3">
                     Contact Information
                  </h4>
                  <div className="space-y-2">
                     <p className="flex items-center gap-2">
                        <span className="font-medium">📞 Phone:</span>
                        <a
                           href="tel:+1234567890"
                           className="text-blue-600 hover:underline"
                        >
                           +1 (234) 567-890
                        </a>
                     </p>
                     <p className="flex items-center gap-2">
                        <span className="font-medium">💬 WhatsApp:</span>
                        <a
                           href="https://wa.me/1234567890"
                           className="text-green-600 hover:underline"
                        >
                           +1 (234) 567-890
                        </a>
                     </p>
                     <p className="flex items-center gap-2">
                        <span className="font-medium">📧 Email:</span>
                        <a
                           href="mailto:info@warehouse.com"
                           className="text-blue-600 hover:underline"
                        >
                           info@warehouse.com
                        </a>
                     </p>
                  </div>
               </div>

               <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-xl mb-3">Business Hours</h4>
                  <div className="space-y-1">
                     <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                     <p>Saturday: 10:00 AM - 4:00 PM</p>
                     <p>Sunday: Closed</p>
                  </div>
               </div>
            </div>
         </div>

         {/* Google Maps Embed */}

         {/* Address and Directions */}
         {/* <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
               <h4 className="font-semibold text-xl mb-3">Our Address</h4>
               <p className="text-gray-700">
                  123 Warehouse Street
                  <br />
                  Lagos Island, Lagos
                  <br />
                  Nigeria
               </p>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
               <h4 className="font-semibold text-xl mb-3">Getting Here</h4>
               <p className="text-gray-700 mb-3">
                  We&apos;re easily accessible by car or public transport. Free
                  parking available on-site.
               </p>
               <a
                  href="https://www.google.com/maps/dir//Lagos+Island,+Lagos,+Nigeria/@6.4550575,3.3941795,12z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
               >
                  Get Directions
               </a>
            </div>
         </div> */}
      </div>
   );
}
