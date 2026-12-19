import type { ReactNode } from 'react';
import { Text } from '@/components/Text';
import { Sparkles } from '@/components/Sparkles';

export function PageTitle({
  title,
  description,
}: {
  title: ReactNode;
  description: string;
}) {
  return (
    <div>
      <div className='fade-in-from-bottom flex items-start gap-3 [animation-delay:75ms]'>
        <Text variant='hd-xxl'>{title}</Text>
        <Sparkles className='h-8 shrink-0 md:h-12' />
      </div>
      <Text
        size='lg'
        className='fade-in-from-bottom mt-4 max-w-prose [animation-delay:150ms]'
      >
        {description}
      </Text>
    </div>
  );
}
