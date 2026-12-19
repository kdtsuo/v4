import Link from 'next/link';
import Image from 'next/image';
import { Text } from '@/components/Text';

interface DiscoverCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export function DiscoverCard({ title, description, image, link }: DiscoverCardProps) {
  return (
    <Link
      href={link}
      className='group flex flex-col gap-3 rounded-xl outline-none focus-visible:ring-3
        focus-visible:ring-ring'
    >
      <div className='relative aspect-4/3 overflow-hidden rounded-xl bg-muted'>
        <Image
          src={image}
          alt=''
          fill
          className='t200e object-cover group-hover:scale-105'
          sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
        />
      </div>
      <div>
        <Text
          as='h3'
          variant='hd-sm'
          className='underline-offset-4 group-hover:underline'
        >
          {title}
        </Text>
        <Text variant='muted' size='sm'>
          {description}
        </Text>
      </div>
    </Link>
  );
}
