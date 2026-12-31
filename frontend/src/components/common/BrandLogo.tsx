import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  compactOnMobile?: boolean;
  wordmarkClassName?: string;
}

const fullSizes = { sm: 'h-7 max-w-[185px]', md: 'h-8 max-w-[220px]', lg: 'h-9 max-w-[250px]' };
const markSizes = { sm: 'h-7 max-w-[52px]', md: 'h-8 max-w-[58px]', lg: 'h-9 max-w-[65px]' };

export default function BrandLogo({ size = 'md', showName = false, compactOnMobile = false, wordmarkClassName = '' }: BrandLogoProps) {
  if (showName && compactOnMobile) return <span className={`inline-flex min-w-0 items-center ${wordmarkClassName}`}>
    <img src="/brand/gadget-galaxy-logo.png" alt="" className={`${fullSizes[size]} hidden w-auto object-contain sm:block`} />
    <img src="/brand/gadget-galaxy-mark.png" alt="" className={`${markSizes[size]} block w-auto object-contain sm:hidden`} />
  </span>;
  return <img src={showName ? '/brand/gadget-galaxy-logo.png' : '/brand/gadget-galaxy-mark.png'} alt="" className={`${showName ? fullSizes[size] : markSizes[size]} block w-auto object-contain ${wordmarkClassName}`} />;
}
