import type { ReactNode } from 'react';
import Image from 'next/image';
import { PageTitle } from '@/components/PageTitle';

interface PhotoHeroProps {
  image: string;
  alt: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PhotoHero({ image, alt, title, description, children }: PhotoHeroProps) {
  return (
    <div className='relative flex min-h-[80svh] items-end pt-16'>
      <Image className='object-cover' src={image} alt={alt} fill priority sizes='100vw' />
      {/* Darkens only the bottom, where the text sits, so the photo stays visible. */}
      <div
        className='absolute inset-0 bg-linear-to-t from-black/90 via-black/50
          to-transparent'
      />
      <div className='relative container mx-auto px-4 pb-12 text-white'>
        <PageTitle title={title} description={description} />
        {children && (
          <div className='fade-in-from-bottom mt-6 [animation-delay:300ms]'>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
