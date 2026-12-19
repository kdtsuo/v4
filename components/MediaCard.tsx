import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Text } from '@/components/Text';

interface MediaCardProps extends Omit<ComponentProps<'button'>, 'title'> {
  media: ReactNode;
  mediaClassName?: string;
  badges?: ReactNode;
  title: string;
}

/** Image with its details underneath. Spreads button props so it can be a DialogTrigger. */
export function MediaCard({
  media,
  mediaClassName,
  badges,
  title,
  children,
  className,
  ...props
}: MediaCardProps) {
  return (
    <button
      type='button'
      className={cn(
        `group flex h-full w-full cursor-pointer flex-col gap-3 rounded-xl text-left
        outline-none focus-visible:ring-3 focus-visible:ring-ring`,
        className
      )}
      {...props}
    >
      <span
        className={cn(
          'relative block aspect-4/3 w-full overflow-hidden rounded-xl bg-muted',
          mediaClassName
        )}
      >
        {media}
      </span>
      <span className='flex flex-col items-start gap-1.5'>
        <Text
          as='span'
          variant='hd-sm'
          className='underline-offset-4 group-hover:underline'
        >
          {title}
        </Text>
        {children}
        {badges && <span className='mt-1 flex flex-wrap gap-1.5'>{badges}</span>}
      </span>
    </button>
  );
}
