'use client';

import { cn } from '@/lib';
import type { IconLinkWideProps } from '@/types';
import { formatScheduledForBadge, iconMap } from '@/utils';
import { ChevronRight } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import Image from 'next/image';
import { useMemo } from 'react';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function IconLinkWide({
  iconType,
  label,
  link,
  className,
  date,
  price,
  scheduledAt,
  style,
}: IconLinkWideProps) {
  const isNew = useMemo(() => {
    if (!date) return false;
    const sevenDaysAgo = new Date().getTime() - SEVEN_DAYS_MS;
    return new Date(date).getTime() > sevenDaysAgo;
  }, [date]);

  const iconDetails = iconType ? iconMap[iconType] : undefined;
  const Icon = iconDetails?.iconComponent;
  const imagePath = iconDetails?.imagePath;

  return (
    <div
      className={cn(
        'relative flex items-center justify-center',
        scheduledAt && 'opacity-50'
      )}
      style={style}
    >
      <Button
        asChild
        variant='secondary'
        className={cn(
          `t200e group flex h-auto min-h-16 w-full items-center px-5 py-2 text-base
          whitespace-normal not-dark:border-2 not-dark:border-chart-3 not-dark:bg-card
          not-dark:hover:bg-accent`,
          className
        )}
      >
        <a href={link} target='_blank' rel='noopener noreferrer'>
          <div className='flex w-full items-center'>
            <div className='mr-4 shrink-0'>
              <div>{Icon && <Icon className='[&_svg]:size-8' />}</div>
              {imagePath && (
                <Image
                  src={imagePath}
                  alt=''
                  width={32}
                  height={32}
                  className='size-8 object-contain'
                />
              )}
            </div>
            <span className='grow text-left leading-snug'>{label}</span>
            <div className='flex shrink-0 items-center gap-1.5 pl-3'>
              {scheduledAt && <Badge>{formatScheduledForBadge(scheduledAt)}</Badge>}
              {isNew && <Badge>New</Badge>}
              {typeof price === 'number' && !isNaN(price) && (
                <Badge variant={price === 0 ? 'green' : 'outline'}>
                  {price === 0 ? 'Free' : `$${price.toFixed(2)}`}
                </Badge>
              )}
              <ChevronRight
                className='t200e text-muted-foreground group-hover:translate-x-1'
              />
            </div>
          </div>
        </a>
      </Button>
    </div>
  );
}
