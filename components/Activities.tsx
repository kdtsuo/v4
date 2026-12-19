'use client';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui';
import { Text } from '@/components/Text';
import { getDelayClass } from '@/utils';

interface ActivityProps {
  images: string[];
  title: string;
  text: string;
  index: number;
}

function Activity({ images, title, text, index }: ActivityProps) {
  const isReverse = index % 2 !== 0;

  return (
    <div
      className={`fade-in-from-bottom ${getDelayClass(index)} flex flex-col gap-6
        lg:flex-row lg:items-center lg:gap-12 ${isReverse ? 'lg:flex-row-reverse' : ''}`}
    >
      <div className='relative w-full overflow-hidden rounded-xl lg:w-3/5'>
        <Carousel className='h-full w-full'>
          <CarouselContent>
            {images.map((img, i) => (
              <CarouselItem key={i}>
                <div className='relative h-72 w-full lg:h-[420px]'>
                  <Image
                    src={img}
                    alt={`${title} image ${i + 1}`}
                    fill
                    className='object-cover'
                    sizes='(max-width: 1024px) 100vw, 60vw'
                    priority={i === 0 && index === 0}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {images.length > 1 && (
            <>
              <CarouselPrevious
                className='left-4 border-white/30 bg-black/60 text-white hover:bg-black/80
                  hover:text-white'
              />
              <CarouselNext
                className='right-4 border-white/30 bg-black/60 text-white
                  hover:bg-black/80 hover:text-white'
              />
            </>
          )}
        </Carousel>
      </div>

      <div className='flex w-full flex-col gap-3 lg:w-2/5'>
        <Text as='h3' variant='hd-lg'>
          {title}
        </Text>
        <Text variant='muted' className='leading-relaxed'>
          {text}
        </Text>
      </div>
    </div>
  );
}

export function Activities() {
  const activities = [
    {
      images: ['/assets/img/stock/dancepractice.png'],
      title: 'Dance Workshops',
      text: 'Drop-in dance classes open to everyone, plus extra practices for performance groups.',
    },
    {
      images: [
        '/assets/img/stock/events.jpeg',
        '/assets/img/stock/events2.jpeg',
        '/assets/img/stock/events3.jpeg',
      ],
      title: 'K-Pop Events',
      text: 'Random dance challenges, watch parties, karaoke and other activities that share K-pop and Korean culture.',
    },
    {
      images: ['/assets/img/stock/showcase.jpeg'],
      title: 'K-Fest Showcase',
      text: 'Our annual K-pop dance concert, performed by the team.',
    },
  ];

  return (
    <section className='y2k-sky'>
      <div className='container mx-auto px-4 py-16'>
        <Text variant='hd-xl' className='mb-8'>
          What we do
        </Text>

        <div className='flex flex-col gap-16'>
          {activities.map((activity, index) => (
            <Activity
              key={index}
              images={activity.images}
              title={activity.title}
              text={activity.text}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
