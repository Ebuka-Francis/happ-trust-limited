import { ReactNode } from 'react';

interface VideoBackgroundProps {
   src: string;
   children: ReactNode;
   className?: string;
   overlayColor?: string; // Tailwind background color class, e.g., 'bg-black'
   overlayOpacity?: number; // Opacity value from 0.0 to 1.0
}

export default function VideoBackground({
   src,
   children,
   className = '',
   overlayColor = 'bg-black',
   overlayOpacity = 0.5,
}: VideoBackgroundProps) {
   return (
      <div className={`relative overflow-hidden ${className}`}>
         {/* Video element - it should be the base layer */}
         <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0" // z-0 keeps it at the bottom
         >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
         </video>

         {/* Dark Overlay - positioned directly over the video */}
         <div
            className={`absolute inset-0 ${overlayColor}`}
            style={{ opacity: overlayOpacity, zIndex: 1 }} // z-index: 1 to be above video, below content
         ></div>

         {/* Content (e.g., Navbar, text) - positioned above the overlay */}
         <div className="relative z-10 w-full h-full">
            {' '}
            {/* z-index: 10 to be above overlay */}
            {children}
         </div>
      </div>
   );
}
