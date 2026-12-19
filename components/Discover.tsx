import { Text } from '@/components/Text';
import { DiscoverCard } from '@/components/';
import { DiscoverLinks } from '@/lib/data';

export function Discover() {
  return (
    <section className='container mx-auto mt-20 px-4'>
      <Text variant='hd-xl' className='mb-6'>
        More about KDT
      </Text>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
        {DiscoverLinks.map((card) => (
          <DiscoverCard key={card.link} {...card} />
        ))}
      </div>
    </section>
  );
}
