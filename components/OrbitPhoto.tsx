import Image from 'next/image';
import { Sparkles } from '@/components/Sparkles';

/** Photo inside the tilted ring from the KDT logo, with its sparkles at the top right. */
export function OrbitPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className='fade-in-from-bottom relative p-4 [animation-delay:150ms]'>
      <div
        className='relative aspect-4/3 -rotate-6 overflow-hidden rounded-[50%] border-8
          border-white outline-3 outline-chart-2 md:border-12'
      >
        {/* Turned back upright, and scaled so the corners still fill the ring. */}
        <Image
          src={src}
          alt={alt}
          fill
          priority
          className='scale-115 rotate-6 object-cover'
          sizes='(max-width: 1024px) 100vw, 50vw'
        />
      </div>
      <Sparkles className='absolute top-0 right-2 h-20 md:h-28' />
    </div>
  );
}
