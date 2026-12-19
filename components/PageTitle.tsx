import { Text } from '@/components/Text';
import { Sparkles } from '@/components/Sparkles';

export function PageTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <div className='flex items-start gap-3'>
        <Text variant='hd-xxl'>{title}</Text>
        <Sparkles className='h-8 shrink-0 md:h-12' />
      </div>
      <Text size='lg' className='mt-4 max-w-prose'>
        {description}
      </Text>
    </div>
  );
}
