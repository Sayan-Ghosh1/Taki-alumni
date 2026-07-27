import React from 'react';
import takiLogoAsset from '../assets/taki-logo.jpeg';

interface TbaakLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  src?: string;
}

export default function TbaakLogo({ className = "", size = "md", src }: TbaakLogoProps) {
  const dimensions = {
    sm: "h-14 sm:h-16",
    md: "h-24 sm:h-28",
    lg: "h-32 sm:h-40",
    xl: "h-44 sm:h-52 md:h-64",
    custom: ""
  };

  const imageSrc = src || takiLogoAsset;

  return (
    <div className={`inline-block ${className}`} id="tbaak-logo-container">
      <img 
        src={imageSrc} 
        alt="Taki Boys Alumni Association Kolkata (TBAAK)" 
        className={`${dimensions[size]} w-auto object-contain rounded-xl shadow-md border border-emerald-800/20 hover:shadow-lg transition-shadow duration-200 select-none`} 
        referrerPolicy="no-referrer"
        id="tbaak-official-logo"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.getAttribute('data-fallback')) {
            target.setAttribute('data-fallback', 'true');
            target.src = "/taki-logo.jpeg";
          }
        }}
      />
    </div>
  );
}


