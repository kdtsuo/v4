'use client';
import { Fragment, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useGridCols } from '@/hooks';
import { Text } from '@/components/Text';
import { Button } from './ui/button';

export function ExpandableGridSection<T extends { id: string }>({
  title,
  items,
  emptyMessage,
  renderCard,
}: {
  title?: string;
  items: T[];
  emptyMessage?: string;
  renderCard: (item: T, index: number) => ReactNode;
}) {
  const cols = useGridCols();
  const itemsKey = items.map((item) => item.id).join(',');
  const [expanded, setExpanded] = useState(false);
  const [expandedItemsKey, setExpandedItemsKey] = useState(itemsKey);

  if (expandedItemsKey !== itemsKey) {
    setExpandedItemsKey(itemsKey);
    setExpanded(false);
  }

  if (items.length === 0) {
    if (!emptyMessage) return null;
    return (
      <div className='mb-12 last:mb-0'>
        {title && (
          <Text as='h3' variant='hd-md' className='mb-4'>
            {title}
          </Text>
        )}
        <Text variant='muted'>{emptyMessage}</Text>
      </div>
    );
  }

  const hasMore = items.length > cols;
  const visibleItems = expanded ? items : items.slice(0, cols);

  return (
    <div className='mb-12 last:mb-0'>
      <div className='mb-4 flex items-center justify-between gap-4'>
        {title && (
          <Text as='h3' variant='hd-md'>
            {title}
          </Text>
        )}
        {hasMore && (
          <Button
            type='button'
            variant='outline'
            className='ml-auto'
            aria-expanded={expanded}
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? <ChevronUp /> : <ChevronDown />}
            {expanded ? 'Show fewer' : `Show all ${items.length}`}
          </Button>
        )}
      </div>

      <div className='grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'>
        {visibleItems.map((item, i) => (
          <Fragment key={item.id}>{renderCard(item, i)}</Fragment>
        ))}
      </div>
    </div>
  );
}
