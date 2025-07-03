export default function RoundedTypo() {
   return (
      <div className="relative w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 flex flex-col items-center justify-center">
         {/* Top text - outside the SVG, positioned absolutely */}
         {/* <div className="absolute -top-6 sm:-top-8 md:-top-10 lg:-top-12 z-10 text-white text-xs sm:text-sm font-semibold transform -rotate-12 whitespace-nowrap">
            Happy Trust Construction Materials
         </div> */}

         <div className="relative">
            <svg
               width="300"
               height="300"
               viewBox="0 0 300 300"
               className="drop-shadow-2xl"
            >
               {/* Outer circle border */}
               <circle
                  cx="150"
                  cy="150"
                  r="140"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                  className="animate-pulse"
               />

               {/* Inner circle border */}
               <circle
                  cx="150"
                  cy="150"
                  r="120"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  opacity="0.7"
               />

               {/* Main circle background */}
               <circle
                  cx="150"
                  cy="150"
                  r="110"
                  fill="#1a1a1a"
                  stroke="#ffffff"
                  strokeWidth="2"
               />

               {/* "Happy" text - top */}
               <text
                  x="150"
                  y="130"
                  textAnchor="middle"
                  className="fill-white text-2xl font-bold"
                  style={{ fontFamily: 'Arial, sans-serif' }}
               >
                  Happy
               </text>

               {/* "Trust" text - bottom */}
               <text
                  x="150"
                  y="175"
                  textAnchor="middle"
                  className="fill-white text-2xl font-bold"
                  style={{ fontFamily: 'Arial, sans-serif' }}
               >
                  Trust
               </text>

               {/* Animated rotating dots around the circle */}
               <g
                  className="animate-spin"
                  style={{
                     transformOrigin: '150px 150px',
                     animationDuration: '4s',
                  }}
               >
                  {/* Dot 1 */}
                  <circle
                     cx="150"
                     cy="40"
                     r="8"
                     fill="#ffffff"
                     className="drop-shadow-lg"
                  >
                     <animate
                        attributeName="r"
                        values="8;12;8"
                        dur="2s"
                        repeatCount="indefinite"
                     />
                  </circle>

                  {/* Dot 2 */}
                  <circle
                     cx="260"
                     cy="150"
                     r="8"
                     fill="#ffffff"
                     className="drop-shadow-lg"
                  >
                     <animate
                        attributeName="r"
                        values="8;12;8"
                        dur="2s"
                        begin="0.5s"
                        repeatCount="indefinite"
                     />
                  </circle>

                  {/* Dot 3 */}
                  <circle
                     cx="150"
                     cy="260"
                     r="8"
                     fill="#ffffff"
                     className="drop-shadow-lg"
                  >
                     <animate
                        attributeName="r"
                        values="8;12;8"
                        dur="2s"
                        begin="1s"
                        repeatCount="indefinite"
                     />
                  </circle>

                  {/* Dot 4 */}
                  <circle
                     cx="40"
                     cy="150"
                     r="8"
                     fill="#ffffff"
                     className="drop-shadow-lg"
                  >
                     <animate
                        attributeName="r"
                        values="8;12;8"
                        dur="2s"
                        begin="1.5s"
                        repeatCount="indefinite"
                     />
                  </circle>
               </g>

               {/* Additional decorative dots that counter-rotate */}
               <g
                  className="animate-spin"
                  style={{
                     transformOrigin: '150px 150px',
                     animationDuration: '6s',
                     animationDirection: 'reverse',
                  }}
               >
                  {/* Small accent dots */}
                  <circle cx="210" cy="90" r="4" fill="#ffffff" opacity="0.6" />
                  <circle
                     cx="210"
                     cy="210"
                     r="4"
                     fill="#ffffff"
                     opacity="0.6"
                  />
                  <circle cx="90" cy="210" r="4" fill="#ffffff" opacity="0.6" />
                  <circle cx="90" cy="90" r="4" fill="#ffffff" opacity="0.6" />
               </g>
            </svg>
         </div>
         {/* Bottom text - outside the SVG, positioned absolutely */}
         {/* <div className="absolute -bottom-6 sm:-bottom-8 md:-bottom-10 lg:-bottom-12 z-10 text-white text-xs sm:text-sm font-semibold transform rotate-12 whitespace-nowrap">
            SnookerZ.com
         </div> */}
      </div>
   );
}
